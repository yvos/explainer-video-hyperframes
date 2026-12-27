# Uitlegvideo

Uitlegvideo's met voice-over in je eigen huisstijl, gemaakt door je AI-agent (Claude Code of Codex). Je geeft een bron (een document, projectplan, interview, presentatie of je eigen script) en bespreekt het draaiboek met de agent. Daarna maakt de agent de film.

Het maken van de film doet [HyperFrames](https://github.com/heygen-com/hyperframes), open source van HeyGen. De plugin sluit aan op de werkwijze van HyperFrames.

- **Merkpakketten.** Bij het eerste gebruik maak je een merkpakket van je huisstijl: handboek, PowerPoint-template, logo's, lettertypes of, als er niets anders is, je website. Je kunt meerdere huisstijlen hebben; per film kies je er een.
- **Draaiboek.** De agent begint bij de vraag van de kijker. Bij een nieuw verhaal krijg je drie verschillende verhaallijnen. Heb je al een draaiboek, dan controleert de agent dat en legt hij verbeteringen aan je voor. Per shot zie je de tekst voor de stem, de woorden in beeld, de handeling, het geluid en de tijdsduur bij elkaar.
- **Stijlproeven.** Vergelijk drie korte HyperFrames-proeven van dezelfde scène. De huisstijl blijft gelijk. Jij kiest hoe de illustraties eruitzien en hoe het beeld beweegt.
- **Beeldregie.** Je kunt een voorbeeldfilm meegeven. De agent bekijkt hoe die de aandacht stuurt en controleert in de nieuwe film of de acties uit het draaiboek zichtbaar zijn. De agent test de aanpak eerst in de lastigste scène.
- **Tekst in beeld.** De agent controleert of tekst rondom voldoende ruimte heeft in labels, kaders en grafieken. Hij bekijkt ook de laatste regel, wisselende getallen en bewegende kaders. Als tekst te krap staat, past hij eerst de indeling aan en controleert hij alle plekken waar die terugkomt.
- **De stem.** Standaard met [VoiceStudio](https://voicestudio.sh): gratis, op je eigen computer, ook in je eigen stem, voor drafts en de definitieve versie. Desgewenst ElevenLabs (met je eigen abonnement) of een eigen opname. De Mac-stem (`say`) alleen als VoiceStudio er niet is. Klinkt een woord verkeerd of verandert de tekst, dan wordt alleen die passage opnieuw ingesproken.
- **Ondertiteling.** Standaard kan de kijker de ondertiteling aan- en uitzetten. Je krijgt ook losse `.srt`- en `.vtt`-bestanden, bijvoorbeeld voor Stream, Moodle of YouTube. Ingebrande ondertiteling kan ook.
- **Vaste keuzes.** Per huisstijl bewaar je de aanspreekvorm (je of u), geluid, ondertiteling en een vaste intro, outro of bronvermelding. De agent vraagt alleen wat nog open is, zoals het doel en het publiek.

## Een beeldstijl kiezen

Zodra het verhaal vaststaat, maakt de agent drie korte proeven met dezelfde tekst, handeling en timing. Je ziet ze vóór het volledige storyboard, ook als je zelf een draaiboek aanlevert. Denk aan een getekende scène met een student, een collage van documenten en een bewegend schema. In alle drie zie je hoe de student een verslag inlevert en een ontvangstbewijs krijgt. Je kunt de illustraties uit de ene proef combineren met de beweging uit een andere.

Je keuze geldt voor deze film. Je kunt haar ook laten bewaren als optie naast twee nieuwe proeven of als standaard voor volgende films met dit merkpakket. Bij een standaard kun je altijd opnieuw drie varianten vragen. De agent bewaart alleen de beschrijving in `visual-style.json` bij het gekozen merkpakket. Bestaande merkpakketten werken direct. De proeven vereisen geen betaald stijlsjabloon of nieuwe stemopname.

## Animaties hergebruiken

De agent zoekt eerst in de [HyperFrames-catalogus](https://hyperframes.heygen.com/catalog/blocks/data-chart) en daarna in het gekozen merkpakket. Ontbreekt een geschikte animatie, dan kijkt hij bij gratis bronnen zoals [useAnimations](https://useanimations.com/lottie-icons), [LottieFiles](https://lottiefiles.com/free-animations) en [Lordicon](https://lordicon.com/pricing). Zo nodig maakt hij de animatie in HyperFrames. Betaalde opties komen pas aan bod na jouw toestemming.

Per animatie controleert de agent de licentie, de vereiste naamsvermelding en de aansluiting op de huisstijl en de stem. De bronnen staan per film in `sources/animations.md`. Animaties die je voor hergebruik goedkeurt, blijven lokaal in de map `animations/` van dat merkpakket als de licentie dat toestaat. Bestaande merkpakketten werken zonder aanpassingen.

## Nieuwe naam

Deze plugin heette eerst `explainer-video` en heet nu `explainer-video-hyperframes`, naast [explainer-video-remotion](https://github.com/yvos/explainer-video-remotion).

- **Claude Code:** je hoeft niets opnieuw te installeren. Bij de volgende update van de plugin zet Claude Code je installatie zelf om. Je krijgt daar één keer een melding van. Wil je meteen bijwerken: `claude plugin marketplace update explainer-video`. De skill heet nu `/explainer-video-hyperframes:explainer-video-hyperframes`.
- **Codex:** installeer de plugin opnieuw onder de nieuwe naam: `codex plugin marketplace upgrade explainer-video`, `codex plugin remove explainer-video@explainer-video` en `codex plugin add explainer-video-hyperframes@explainer-video`.

Je merkpakketten in `~/ExplainerVideo/brand-kits/` blijven gewoon werken.

## Installeren

Je hebt Claude Code of Codex nodig. De rest doet de AI: je hoeft geen terminal te gebruiken.

Plak deze zin in Claude Code of Codex:

> Installeer de plugin van https://github.com/yvos/explainer-video-hyperframes volgens INSTALL.md.

De AI kijkt wat er op je computer ontbreekt en stelt je een paar vragen:

- of hij de ontbrekende onderdelen mag installeren (onder andere HyperFrames en FFmpeg);
- of je [VoiceStudio](https://voicestudio.sh) wilt gebruiken: een gratis app die stemmen op je eigen computer maakt, ook met je eigen stem (kan ook later);
- in welke taal je video's meestal zijn.

Een paar dingen doe je zelf, de AI legt uit hoe:

- **Een mooie gratis stem downloaden op je Mac.** De AI opent de juiste instelling voor je.
- **Een ElevenLabs-sleutel maken**, als je ElevenLabs wilt. De AI opent de pagina en een leeg tekstbestand waarin je de sleutel plakt. Zo komt de sleutel nooit in de chat.
- **VoiceStudio de eerste keer openen**, als je VoiceStudio wilt. Op een Mac met Homebrew installeert de AI het voor je. Anders download je het zelf via [de downloadpagina](https://github.com/debpalash/VoiceStudio/releases/latest). Daarna open je de app één keer en download je het spraakmodel. De AI zet de MCP-server van VoiceStudio klaar voor Claude Code, Codex of T3 Code.
- **Het wachtwoord van je Mac**, als de AI Homebrew moet installeren.

Gebruiksmeldingen aan HyperFrames zet de AI uit. Start daarna een nieuwe sessie.

## VoiceStudio (standaardstem)

Met [VoiceStudio](https://voicestudio.sh) maak je de stem gratis op je eigen computer. Je kunt er ook je eigen stem mee klonen, of een stem laten ontwerpen op basis van een beschrijving. Het kan als conceptstem én als definitieve stem. Wil je het later toevoegen, vraag dan: "Zet VoiceStudio aan voor mijn uitlegvideo's." Let op: het standaardspraakmodel mag je alleen niet-commercieel gebruiken. Kloon alleen je eigen stem of een stem waarvoor je toestemming hebt.

## ElevenLabs (optioneel)

Wil je ElevenLabs later toevoegen, vraag dan: "Zet ElevenLabs aan voor mijn uitlegvideo's." De AI doet dan dezelfde stappen als bij de installatie.

### Een stem toevoegen

De agent kan alleen stemmen gebruiken die in je eigen stemmen staan. De standaardstemmen van ElevenLabs staan daar al, maar die zijn Engelstalig. Een stem in je eigen taal haal je uit de openbare bibliotheek, en dat toevoegen doe je zelf: de agent kan het niet.

1. Vraag de agent om stemmen in je taal, bijvoorbeeld: "Zoek Nederlandse ElevenLabs-stemmen voor een uitlegvideo." Je krijgt een korte lijst met voorbeelden om te beluisteren; die kosten geen tekens.
2. Ga op [elevenlabs.io](https://elevenlabs.io/app/voice-library) naar **Voice Library** en zoek de naam van de stem die je kiest.
3. Klik op **Add** (of **Add to my voices**). Het gratis abonnement heeft drie plekken.
4. Zeg tegen de agent welke stem het wordt. Hij zet de stem in het merkpakket (`voice.json`) en gebruikt hem voortaan bij die huisstijl.

Gebruikt de agent een stem die je nog niet hebt toegevoegd, dan meldt ElevenLabs `voice_not_found`. Dat kost geen tekens: voeg de stem toe en probeer opnieuw.

Op het gratis abonnement (10.000 tekens per maand) mag je de audio alleen niet-commercieel gebruiken, met vermelding van ElevenLabs.

Als je geen ElevenLabs-tegoed wilt gebruiken, slaat de agent alle ElevenLabs-aanroepen over.

Bij gebruik van ElevenLabs telt de agent vooraf de tekens van de spreektekst. Waar mogelijk maakt hij één doorlopende opname met vaste steminstellingen. Bij langere teksten kiest hij pauzes tussen onderwerpen als knippunten. HyperFrames gebruikt de opname en de woordtijden voor de montage. Zo kan het beeld wisselen terwijl de verteller doorpraat.

Dezelfde stem kan per opname anders klinken. Je krijgt luisterpunten voor de overgangen en voor het begin, midden en einde van de film. Bij een tekstwijziging maakt de agent alleen de benodigde passage opnieuw, met controle van beide aansluitingen. Voor een extra betaalde proef of een ruimere heropname vraagt hij eerst toestemming.

## Gebruiken

Vraag je agent bijvoorbeeld:

- "Maak een uitlegvideo van dit projectplan." (met het bestand erbij)
- "Laat dezelfde scène in drie stijlen zien. Houd de huisstijl en de spreektekst gelijk."
- "Combineer de illustraties van A met de camerabeweging van C en bewaar die combinatie als standaard voor dit merk."
- "Controleer eerst mijn draaiboek. Geef per shot aan wat de kijker hoort en ziet."
- "Bewaar de goedgekeurde animatie van de aanvraag voor volgende films in deze huisstijl."
- "Maak een merkpakket van onze huisstijl." (met handboek, template en logo's)
- "Maak de definitieve versie met ElevenLabs."

Merkpakketten staan in `~/ExplainerVideo/brand-kits/`, per huisstijl een map. Een andere plek kies je met de omgevingsvariabele `EXPLAINER_VIDEO_HOME`.

## Privacy

Je huisstijlmateriaal en bronnen blijven op je eigen computer. De agent stuurt niets naar HeyGen of ElevenLabs zonder dat jij die keuze maakt. Gebruiksmeldingen aan HyperFrames staan standaard uit; de plugin zet ze bij de installatie uit met `hyperframes telemetry disable`.

## Licentie

Apache 2.0, net als HyperFrames.
