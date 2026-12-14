/* =========================================================================
   FOUMILAYO SHOP — Route serveur d'initiation de paiement FedaPay
   -------------------------------------------------------------------------
   À déployer sur un hébergement Node (VPS, Render, Railway, Alwaysdata…).
   Ne mettez JAMAIS la clé secrète dans le navigateur : elle vit ici, en
   variable d'environnement.

   Variables d'environnement :
     FEDAPAY_SECRET_KEY=sk_live_...
     FEDAPAY_ENV=live            (ou sandbox pour tester)

   Installation :
     npm install express node-fetch

   Démarrage :
     node server-paiement.js
   ========================================================================= */

const express = require('express');
const fetch = require('node-fetch');

const app = express();
app.use(express.json());

const FEDAPAY_API = process.env.FEDAPAY_ENV === 'sandbox'
  ? 'https://sandbox-api.fedapay.com/v1'
  : 'https://api.fedapay.com/v1';

const ZONES = {
  calavi: 500, cotonou: 500, porto: 1000, autre: 1000
};

/* Initiation d'une transaction mobile money */
app.post('/api/paiement/initier', async (req, res) => {
  try {
    const c = req.body || {};

    // 1. Recalculer le montant côté serveur : ne JAMAIS faire confiance au client
    const articles = Array.isArray(c.articles) ? c.articles : [];
    const sousTotal = articles.reduce((s, a) => s + Number(a.prix) * Number(a.qty), 0);
    const livraison = c.reception && c.reception.type === 'retrait'
      ? 0
      : (ZONES[c.reception && c.reception.zone] ?? 1000);
    const montant = sousTotal + livraison;   // frais FedaPay à la charge du marchand

    if (montant <= 0) return res.status(400).json({ erreur: 'montant_invalide' });
    if (!['mtn', 'moov', 'celtiis'].includes(c.operateur)) {
      return res.status(400).json({ erreur: 'operateur_invalide' });
    }

    // 2. Créer la transaction chez FedaPay
    const rep = await fetch(`${FEDAPAY_API}/transactions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.FEDAPAY_SECRET_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        description: `Commande FOUMILAYO SHOP — ${articles.length} article(s)`,
        amount: montant,
        currency: { iso: 'XOF' },
        callback_url: 'https://foumilayo.shop/paiement-retour',
        customer: {
          firstname: (c.client && c.client.nom) || 'Client',
          lastname: 'FOUMILAYO',
          email: (c.client && c.client.email) || 'commande@foumilayo.shop',
          phone_number: {
            number: c.telephonePaiement,
            country: 'BJ'
          }
        }
      })
    });

    const data = await rep.json();
    if (!rep.ok) return res.status(502).json({ erreur: 'fedapay_refus', detail: data });

    // 3. Demander le débit mobile money (le client reçoit un push USSD)
    const txId = data['v1/transaction'] && data['v1/transaction'].id;
    const debit = await fetch(`${FEDAPAY_API}/transactions/${txId}/pay`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.FEDAPAY_SECRET_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        mode: c.operateur,              // mtn | moov | celtiis
        phone_number: c.telephonePaiement
      })
    });

    const dataDebit = await debit.json();
    if (!debit.ok) return res.status(502).json({ erreur: 'debit_refuse', detail: dataDebit });

    // 4. Répondre au navigateur
    return res.json({
      statut: 'demande_envoyee',
      transaction: String(txId),
      montant,
      message: 'Validez la transaction sur votre téléphone.'
    });

  } catch (e) {
    console.error('[paiement]', e);
    return res.status(500).json({ erreur: 'erreur_serveur' });
  }
});

/* Webhook : FedaPay prévient ici quand le client a validé (ou refusé) */
app.post('/api/paiement/webhook', (req, res) => {
  const ev = req.body || {};
  console.log('[webhook fedapay]', ev.name, ev.entity && ev.entity.id);
  // TODO : vérifier la signature, puis :
  //  - si ev.name === 'transaction.approved'  -> marquer la commande payée, envoyer le mail/WhatsApp
  //  - si ev.name === 'transaction.declined'  -> prévenir le client
  //  - si ev.name === 'transaction.canceled'  -> libérer le stock
  res.sendStatus(200);
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Route paiement prête sur le port', process.env.PORT || 3000);
});
