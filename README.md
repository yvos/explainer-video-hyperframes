# Uitlegvideo

Uitlegvideo's met voice-over in je eigen huisstijl, gemaakt door je AI-agent (Claude Code of Codex). Je geeft een bron (een document, projectplan, interview, presentatie of je eigen script) en bespreekt het draaiboek met de agent. Daarna maakt de agent de film.

Het maken van de film doet [HyperFrames](https://github.com/heygen-com/hyperframes), open source van HeyGen. Deze plugin voegt alleen toe wat HyperFrames openlaat:

- **Merkpakketten.** Bij het eerste gebruik maak je een merkpakket van je huisstijl: handboek, PowerPoint-template, logo's, lettertypes of, als er niets anders is, je website. Je kunt meerdere huisstijlen hebben; per film kies je er een.
- **Het draaiboek** volgt de stappen van HyperFrames, met een akkoord na elke stap: drie verhaallijnen, de regieaanwijzing, een storyboard met een beeld per scène, de vaste tekst voor de voice-over.
- **De stem.** Drafts met een gratis stem op je Mac; de definitieve versie met ElevenLabs (optioneel, met je eigen abonnement) of een eigen opname.

## Wat je nodig hebt

- Claude Code of Codex.
- Op een Mac met [Homebrew](https://brew.sh): `brew install git-lfs`. HyperFrames gebruikt Git LFS; zonder kan de installatie HyperFrames niet ophalen.

De rest (HyperFrames, Node, FFmpeg, uv) regelt de plugin zelf bij het eerste gebruik. Hij vraagt eerst of hij mag installeren.

## Installeren

**Claude Code**

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin marketplace add yvos/explainer-video
claude plugin install explainer-video@explainer-video
```

HyperFrames wordt automatisch mee geïnstalleerd.

**Codex**

```bash
codex plugin marketplace add yvos/explainer-video
codex plugin add explainer-video@explainer-video
```

De plugin installeert HyperFrames bij het eerste gebruik.

**Andere agents:** `npx skills add yvos/explainer-video`.

Start daarna een nieuwe sessie en vraag bijvoorbeeld: "Maak een uitlegvideo van dit document." De eerste keer loopt de plugin de installatie na:

- wat ontbreekt, installeert hij;
- gebruiksmeldingen aan HyperFrames zet hij uit;
- hij helpt je met een draftstem;
- en, als je dat wilt, met ElevenLabs.

## ElevenLabs (optioneel)

1. Maak in ElevenLabs een API-sleutel (Developers › API Keys). Voor alleen spraak volstaan de rechten Text to Speech, Voices (lezen) en User (lezen).
2. Geef de sleutel aan de plugin. Je typt hem zelf in, niet in de chat:
   - **Claude Code:** de plugin brengt de officiële [ElevenLabs-MCP](https://github.com/elevenlabs/elevenlabs-mcp) mee. Typ `/plugin configure explainer-video@explainer-video`, vul de sleutel in en start een nieuwe sessie. Zonder sleutel staat ElevenLabs uit.
   - **Codex:** `codex mcp add elevenlabs --env ELEVENLABS_API_KEY=<sleutel> -- uvx elevenlabs-mcp` in een terminal, daarna een nieuwe sessie.
3. Kies een stem en voeg hem toe aan je eigen stemmen (zie hieronder).

### Een stem toevoegen

De agent kan alleen stemmen gebruiken die in je eigen stemmen staan. De standaardstemmen van ElevenLabs staan daar al, maar die zijn Engelstalig. Een stem in je eigen taal haal je uit de openbare bibliotheek, en dat toevoegen doe je zelf: de agent kan het niet.

1. Vraag de agent om stemmen in je taal, bijvoorbeeld: "Zoek Nederlandse ElevenLabs-stemmen voor een uitlegvideo." Je krijgt een korte lijst met voorbeelden om te beluisteren; die kosten geen tekens.
2. Ga op [elevenlabs.io](https://elevenlabs.io/app/voice-library) naar **Voice Library** en zoek de naam van de stem die je kiest.
3. Klik op **Add** (of **Add to my voices**). Het gratis abonnement heeft drie plekken.
4. Zeg tegen de agent welke stem het wordt. Hij zet de stem in het merkpakket (`voice.json`) en gebruikt hem voortaan bij die huisstijl.

Gebruikt de agent een stem die je nog niet hebt toegevoegd, dan meldt ElevenLabs `voice_not_found`. Dat kost geen tekens: voeg de stem toe en probeer opnieuw.

Op het gratis abonnement (10.000 tekens per maand) mag je de audio alleen niet-commercieel gebruiken, met vermelding van ElevenLabs.

ElevenLabs rekent per teken. De agent zegt vooraf hoeveel tekens het script heeft, en maakt bij een wijziging alleen de gewijzigde scènes opnieuw.

## Gebruiken

Vraag je agent bijvoorbeeld:

- "Maak een uitlegvideo van dit projectplan." (met het bestand erbij)
- "Maak een merkpakket van onze huisstijl." (met handboek, template en logo's)
- "Maak de definitieve versie met ElevenLabs."

Merkpakketten staan in `~/ExplainerVideo/brand-kits/`, per huisstijl een map. Een andere plek kies je met de omgevingsvariabele `EXPLAINER_VIDEO_HOME`.

## Privacy

Je huisstijlmateriaal en bronnen blijven op je eigen computer. De agent stuurt niets naar HeyGen of ElevenLabs zonder dat jij die keuze maakt. Gebruiksmeldingen aan HyperFrames staan standaard uit; de plugin zet ze bij de installatie uit met `hyperframes telemetry disable`.

## Licentie

Apache 2.0, net als HyperFrames.
