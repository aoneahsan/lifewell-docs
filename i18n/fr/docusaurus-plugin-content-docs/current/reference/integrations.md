---
title: Services externes
description: "Chaque service extérieur avec lequel LifeWell échange, de Supabase à Google : à quoi il sert, ce qu’il reçoit, et pourquoi un service sans clé est ignoré."
keywords: [intégrations LifeWell, services tiers, supabase, google drive, polar, anthropic, sentry, amplitude, clarity, onesignal]
topics: [reference, privacy]
sidebar_position: 3
---

# Services externes

Tout ce avec quoi LifeWell échange et qui n’est pas LifeWell. À part la base de données, sans laquelle l’application ne peut pas tourner, **chacun est désactivé quand sa clé est absente** — un service non configuré est entièrement ignoré, au lieu d’échouer pendant l’utilisation.

Ce que vous connectez vous-même — un assistant IA, une adresse de webhook, un calendrier qui lit votre flux — reçoit ce que vous lui avez permis, et se trouve décrit dans [Développeurs](../developers/index.md).

## Votre dossier \{#your-record}

| Service | Rôle | Ce qu’il reçoit |
|---|---|---|
| **Supabase** | La base de données et la connexion | Tout ce que vous notez. C’est là que se trouve le dossier |
| **Compte Google** | La connexion | Votre adresse e-mail et votre nom, de Google vers nous |
| **Google Drive** | Vos photos et vos fichiers | Les fichiers eux-mêmes, dans **votre** Drive, avec une autorisation qui n’atteint que ce que LifeWell a créé |
| **Cloudflare** | Héberge l’application web | Les requêtes vers le site, dont votre adresse IP et les données du navigateur |
| **Open Food Facts** | Trouve un aliment emballé grâce au numéro imprimé sous son code-barres, lorsque vous le saisissez | Ce numéro, et ce que voit tout site web à qui l’on demande une page. Rien n’est envoyé pour un aliment que LifeWell a déjà dans sa propre liste |

La connexion passe uniquement par Google : **nous ne voyons et ne conservons donc jamais de mot de passe**.

## Ce qui va à une IA \{#what-goes-to-an-ai}

| Service | Rôle | Ce qu’il reçoit |
|---|---|---|
| **Anthropic** | Rédige les réponses de l’IA : une estimation alimentaire, une note sur vos mesures et les fiches proposées à partir d’un enregistrement fait avec Dicter | Uniquement les éléments de cette seule demande |
| **OpenAI** | Répond lorsqu’Anthropic est indisponible, et toujours lorsque vous ajoutez votre propre clé OpenAI | La même chose, pour les demandes auxquelles il répond |
| **Groq** | Produit sur un serveur la version écrite d’un enregistrement fait avec Dicter | L’enregistrement lui-même, pendant le temps nécessaire pour le mettre par écrit |
| **Le service vocal de votre navigateur** | La version écrite immédiate, pendant que vous parlez | Votre voix pendant que vous parlez. Le navigateur choisit le service, et celui-ci peut envoyer l’audio aux serveurs de son fournisseur |

[Confidentialité et sécurité](../concepts/privacy-and-security.md#what-goes-to-an-ai) dit ce que porte chaque demande, et ce qui n’est jamais envoyé.

## Payer une offre \{#paying-for-a-plan}

| Service | Rôle | Ce qu’il reçoit |
|---|---|---|
| **Polar** | Encaisse les paiements par carte sur le web, en tant que revendeur et vendeur légal | Votre adresse e-mail, votre nom, votre pays de facturation, la carte avec laquelle vous payez, l’offre que vous avez achetée et votre identifiant de compte LifeWell. LifeWell ne voit jamais la carte |
| **Google Play Billing** | Les abonnements dans l’application Android | Rien aujourd’hui : c’est construit, et désactivé pour le moment. Voir [Offres](../plans.md#on-android) |

Rien de votre dossier ne va à l’un ni à l’autre.

## Vous avertir \{#telling-you-things}

| Service | Rôle | Ce qu’il reçoit |
|---|---|---|
| **OneSignal** | Les notifications push facultatives | Une fois les notifications push activées sur un appareil, l’abonnement de cet appareil et votre identifiant de compte LifeWell. Aucune de vos entrées |

Les notifications push sont volontairement **en réception seulement** : l’application abonne un appareil et ouvre la bonne page quand vous touchez une notification. L’équipe LifeWell peut diffuser un message ; l’application n’envoie pas automatiquement de notification push pour ce qui se passe dans votre compte. Les rappels ne passent pas par OneSignal : un rappel Android est programmé sur l’appareil, et un rappel de dose apparaît dans la boîte de réception LifeWell. Voir [Rappels](../features/reminders.md#push-notifications).

## Comment nous savons que le produit fonctionne \{#how-we-know-the-product-works}

| Service | Rôle | Ce qu’il reçoit |
|---|---|---|
| **Google Analytics 4** | Quelles pages sont utilisées | La page, un nom d’événement et des propriétés autorisées, le type d’appareil et, approximativement, la région du monde d’où vient la visite |
| **Amplitude** | Quelles actions sont effectuées | La page, un nom d’événement et des propriétés autorisées |
| **Microsoft Clarity** | Enregistrement des visites, pour trouver où l’interface échoue | Certaines pages publiques, quand votre compte n’est pas ouvert. Il n’est pas chargé dans votre dossier |
| **Sentry** | Les erreurs | L’échec, l’écran et la version. Ni nom, ni adresse e-mail, ni adresse IP |

**Aucun d’eux ne transporte le contenu de votre dossier.** Une propriété de mesure ne passe que si le registre de l’événement la déclare et si sa valeur satisfait un contrôle de type : une phrase, une adresse e-mail ou une mesure ne peuvent donc pas passer. Les filtres sont testés en y faisant passer de vrais identifiants, et le test échoue si un seul survit.

Clarity ne reçoit aucun identifiant de compte LifeWell. Les trois autres en reçoivent un une fois votre compte ouvert : ils ne sont donc pas anonymes.

## Garder les formulaires utilisables \{#keeping-the-forms-usable}

| Service | Rôle |
|---|---|
| **Cloudflare Turnstile** | Un contrôle contre les robots sur les formulaires de contact et de participation, et sur une réponse à un dossier partagé |

Turnstile reçoit des signaux du navigateur et de l’appareil. Il ne reçoit pas ce que vous saisissez dans ces formulaires.

## Fichiers et e-mails envoyés \{#files-and-outbound-email}

Les enregistrements faits avec Dicter, les copies programmées, les photos de cartes d’identité et le reçu d’un virement sont conservés sur un service de stockage qui nous appartient. Vos photos et vos fichiers n’y sont pas : ils se trouvent dans votre Google Drive. [Où se trouve votre dossier](../your-data/where-it-lives.md) énumère chaque endroit.

Les e-mails de LifeWell partent du même service, et non d’une plateforme d’e-mails tierce. Vous en recevez un quand votre compte est créé ou supprimé, quand une copie programmée est prête, quand quelqu’un vous donne une place Family ou vous contacte au sujet de votre groupe sanguin, et quand quelque chose qui peut atteindre votre compte change : une clé d’accès, une adresse de webhook, un flux de calendrier, une application connectée ou la connexion en deux étapes. Une invitation part à l’adresse qu’un membre nous a demandé d’inviter. Si vous arrivez par l’un de nos e-mails, nous notons lequel ; la [politique de confidentialité](https://lifewellapp.com/privacy) dit à quoi cela sert.

## Mises à jour à distance \{#over-the-air-updates}

L’application Android reçoit des paquets signés de Native Update, un service qui nous appartient. Il apprend la version installée, la langue du téléphone et votre adresse IP, associées à un nombre aléatoire créé pour cette seule installation. Si l’application reste trop ancienne, il apprend aussi le modèle du téléphone, sa version d’Android, le type de connexion et les mises à jour essayées. Aucun nom, aucun compte et rien de votre dossier ne lui parvient. Google Play distribue les versions natives. Voir [Android](../platforms/android.md#over-the-air-updates).

## Ce qui est absent volontairement \{#what-is-deliberately-absent}

- **Aucun réseau publicitaire**, et aucun code publicitaire tiers.
- **Aucun courtier en données, et aucune vente de quoi que ce soit.**
- **Aucun backend Firebase.** L’application 2.x tournait sur la base de documents de Google ; la version 3.0.0 ne le fait plus, et l’un des défauts que corrige cette reconstruction est l’épuisement du quota de lectures qui avait mis l’application 2.x hors service pendant une journée.
- **Aucun fournisseur de cartes.** LifeWell n’affiche aucun plan des rues : aucun service de cartographie n’apprend donc où vous êtes.
- **Aucune connexion à un calendrier externe.** Rien n’est lu dans Google Agenda ni dans un autre calendrier, et rien n’y est écrit. Un calendrier peut lire le vôtre grâce à une [adresse privée](../developers/calendar-feeds.md) que vous créez.
