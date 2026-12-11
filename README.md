# 🌐 Indie Web 🌐

## 📄 Description

Indie Web is a set of three OSINT and puzzle CTF challenges created for **The Hunt V2**, a Capture The Flag cybersecurity event made with WhiteOps. Each challenge is its own small, handmade website, and each one wears a completely different face of the old personal web.

I made these challenges as a tribute to the indie web: the hand-coded, sticker-covered, slightly chaotic personal pages you still find on Neocities. Each site borrows from a different corner of it:

- **Glitter & Shine** is a cutesy pink shrine page, full of Sanrio, Animal Crossing, blinkies and buttons linking to real Neocities sites.
- **Spiritual Dean** is a calm, esoteric "enlightenment" page, built around sacred geometry and Elder Futhark runes.
- **The Purgatory** is a descent into internet horror, lost media and analog horror rabbit holes, on a page that slowly loses its mind.

## 🔮 Spiritual Dean 🔮

<p align="center">
  <img src="./assets/spiritual-dean.gif" alt="Spiritual Dean demo" width="700"/>
</p>

### 🎯 Your objective

"Thou shall solve the three conundrums for thy path to be clear once again." Light up the squares, put the spiral back together and decipher the runic codex. Solve all three puzzles to make the door appear.

<details>
    <summary>
        <strong>Reveal solution</strong>
    </summary><br>

- **Squares:** each click toggles a square and its two neighbours (the row wraps around). Click each of the five squares once, in any order: 5 clicks is the shortest and only solution.
- **Spiral:** the shortest solution takes 22 moves. Starting with the gap in the bottom-right corner, slide the tile next to the gap in this direction each time:
  `↓ → ↑ → ↓ ↓ ← ← ↑ → ↑ ← ↓ → → ↓ ← ← ↑ → ↑ ←`
- **Codex:** read the riddle as a sequence of runes: Dagaz (dawn), Isa (ice), Jera (the yearly cycle), Mannaz (humankind), Perthro (fate).

</details>

## ✨ Glitter & Shine ✨

<p align="center">
  <img src="./assets/glitter-and-shine.gif" alt="Glitter & Shine demo" width="700"/>
</p>

### 🎯 Your objective

The owner of the page lost her **boba**, her **cake** and her **diamond**, and they are scattered all over her website. Help the characters around the page with their little problems, collect the three items and bring them back to her to open the way forward.

<details>
    <summary>
        <strong>Reveal solution</strong>
    </summary><br>

- **Cake:** Tom Nook can speak to animals. Following his hints, feed the cats from left to right: coconut, peach, cherries.
- **Diamond:** drag the gift box away to uncover the diamond hidden under it.
- **Boba:** place the right sticker on each page of the scrapbook: the cat, the rose, the Pegasus constellation, Rose Quartz, the strawberry tart.

Click each item to hand it back, then click the character to go to the next page.

</details>

## 🕯️ The Purgatory 🕯️

<p align="center">
  <img src="./assets/the-purgatory.gif" alt="The Purgatory demo" width="700"/>
</p>

### 🎯 Your objective

A soul is trapped in a purgatory of obscure internet questions, and it is begging you to set it free. Answer ten of them to fill every slot and earn the flag. The catch: the page reshuffles itself every 30 seconds, and the longer you take, the more it shakes, tilts and falls apart.

Every answer can be found online: creepypastas, analog horror, games, music and a few real events.

<details>
    <summary>
        <strong>Reveal solution</strong>
    </summary><br>

| Question                                                    | Answer                    |
| ----------------------------------------------------------- | ------------------------- |
| Main danger of the 368th floor of the Backrooms             | fire                      |
| Where the D20 die is found in _MyHouse.wad_                 | pool                      |
| Name of "victim one" in _Mandela Catalogue_ Vol. 1          | Mark                      |
| Disease portrayed by _Everywhere at the End of Time_        | Alzheimer                 |
| 18th character introduced in _Too Many Cooks_               | Smarf                     |
| Beelzebub's third piece of art in _Sally Face_              | Trapanrot                 |
| How long Hawaiians thought they were going to die in 2018   | 38 minutes and 13 seconds |
| The Twin's Husband phone number in _No, I'm not a Human_    | 060-171                   |
| Skill Sunny learns after jumping in the lake                | Persist                   |
| Artist of the song playing on the page                      | deadcitizen               |
| Word that instantly breaks down Kotoko Utsugi               | gentle                    |
| Orphan photographed by David "Chim" Seymour drawing "home"  | Tereska                   |
| Points of interest to photograph in _Iron Lung_             | 10                        |
| Actress playing the witch in episode 847 of _Sesame Street_ | Margaret Hamilton         |

</details>

## 🙏 Credits

All characters, artworks, songs and fonts belong to their respective owners. Click a file name to see the picture.

### 🔮 Spiritual Dean

- **Music:** "Quiet and Falling" by Lena Raine, from the [Celeste Original Soundtrack](https://radicaldreamland.bandcamp.com/album/celeste-original-soundtrack) (2018)
- **Fonts:** Opiated (BRK) by Brian Kent ([Ænigma Fonts](https://www.fontspace.com/%C3%A6nigma-fonts)), [Glass Antiqua](https://fonts.google.com/specimen/Glass+Antiqua) by Denis Masharov (SIL Open Font License)
- **Geometric figure** ([`geometric-figure.svg`](./Spiritual%20Dean/images/geometric-figure.svg)): GM2R Studios, via [Openclipart](https://openclipart.org/) (public domain)
- **Door** ([`door.png`](./Spiritual%20Dean/images/door.png)): Pepete (from the file's metadata)

### ✨ Glitter & Shine

- **Music:** ["glitter ✩‧₊˚"](https://lexycat.bandcamp.com/track/glitter) by lexycat (2024)
- **Font:** [Cheri](https://www.dafont.com/cheri.font) by Font•a•licious Fonts
- **Animal Crossing** ([Isabelle](./Glitter%20%26%20Shine/images/isabelle.gif), [Tom Nook](./Glitter%20%26%20Shine/images/nook.gif), [`red.jpeg`](./Glitter%20%26%20Shine/images/red.jpeg), [`beige.jpeg`](./Glitter%20%26%20Shine/images/beige.jpeg), [`yellow.jpeg`](./Glitter%20%26%20Shine/images/yellow.jpeg), [`acnh.jpg`](./Glitter%20%26%20Shine/images/acnh.jpg)): Nintendo
- **Kirby** ([`kirby.gif`](./Glitter%20%26%20Shine/images/kirby.gif)): Nintendo / HAL Laboratory
- **Madoka Kaname** ([`character.gif`](./Glitter%20%26%20Shine/images/character.gif)): _Puella Magi Madoka Magica_, Magica Quartet / Aniplex
- **Monomi** ([`monomi.gif`](./Glitter%20%26%20Shine/images/monomi.gif)): _Danganronpa 2: Goodbye Despair_, Spike Chunsoft
- **Steven Universe stickers** ([Peridot](./Glitter%20%26%20Shine/images/scrap/placeholder16.webp), [Sapphire](./Glitter%20%26%20Shine/images/scrap/placeholder17.png), [Rose Quartz](./Glitter%20%26%20Shine/images/scrap/placeholder18.png), [Pearl](./Glitter%20%26%20Shine/images/scrap/placeholder19.png), [Lapis Lazuli](./Glitter%20%26%20Shine/images/scrap/placeholder20.png)): Rebecca Sugar / Cartoon Network
- **KOYA sticker** ([`placeholder5.png`](./Glitter%20%26%20Shine/images/scrap/placeholder5.png)): BT21, LINE Friends
- **Classroom background** ([`class.jpg`](./Glitter%20%26%20Shine/images/class.jpg)): Deztinie, via [iStock](https://www.istockphoto.com/) (asset 1488380077)
- **Pink clouds** ([`pink_cloud.jpg`](./Glitter%20%26%20Shine/images/pink_cloud.jpg)): Jennifer Claesson, via [rawpixel](https://www.rawpixel.com/)
- **Heart background** ([`hearts.gif`](./Glitter%20%26%20Shine/images/backgrounds/hearts.gif)): [MoMoHouse](http://www.momohouse.net/)
- **Vecteezy stickers:** [cosmos flower](./Glitter%20%26%20Shine/images/scrap/placeholder7.png) by suwi19, [strawberry waffle](./Glitter%20%26%20Shine/images/scrap/placeholder22.png) by techatham.th486874, [pansies](./Glitter%20%26%20Shine/images/scrap/placeholder9.png), all via [Vecteezy](https://www.vecteezy.com/)
- **Neocities buttons:** [nekonokuni](https://nekonokuni.neocities.org/) ([`1.gif`](./Glitter%20%26%20Shine/images/stickers/1.gif)), [mimikitty49](https://mimikitty49.neocities.org) ([`2.gif`](./Glitter%20%26%20Shine/images/stickers/2.gif)), [lazer-bunny](https://lazer-bunny.neocities.org) ([`4.gif`](./Glitter%20%26%20Shine/images/stickers/4.gif)), [lemonadehammer](https://lemonadehammer.neocities.org/) ([button](https://lemonadehammer.neocities.org/Artnstuff/IMG_0281.gif)), [advelos](https://advelos.neocities.org) ([button](https://file.garden/ZnXXbnWZT2iPJ907/neocities/homepage%20v2/my%20button/advelos%20button))
- **Virtual pet:** [GifyPet](https://gifypet.neocities.org/)
- **Cat memes** ([`cat-jumping.gif`](./Glitter%20%26%20Shine/images/cat-jumping.gif), [`spin.gif`](./Glitter%20%26%20Shine/images/spin.gif), [`lowpolycat.png`](./Glitter%20%26%20Shine/images/lowpolycat.png), [`whisper.jpeg`](./Glitter%20%26%20Shine/images/whisper.jpeg)): internet memes, original authors unknown

### 🕯️ The Purgatory

- **Music:** "I cant believe I used to cry about you." by DEADCITIZEN, from _you're kidding, right?_ (2022); a track from the [OMORI soundtrack](https://omori.bandcamp.com/music) by Pedro Silva, Jami Lynne and bo en
- **Fonts:** [Anarchaos](https://www.fontspace.com/anarchaos-font-f34511) by Krisna Teja, [Heraldic Shadows](https://www.myfonts.com/collections/heraldic-shadows-font-imoodev) by Imoodev, [Hello Fanny](https://www.fontspace.com/hello-fanny-font-f89444) by FinTypeStudio, HypnOS Blackout (made with FontStruct, author unknown)
- **Question pictures**, each taken from the work its question is about:

| Picture                                              | Work                                               | Rights                               |
| ---------------------------------------------------- | -------------------------------------------------- | ------------------------------------ |
| [`0.jpg`](./The%20Purgatory/images/pictures/0.jpg)   | The Backrooms                                      | original anonymous 4chan photo       |
| [`1.jpg`](./The%20Purgatory/images/pictures/1.jpg)   | _MyHouse.wad_                                      | Steve Nelson (Veddge)                |
| [`2.jpg`](./The%20Purgatory/images/pictures/2.jpg)   | _The Mandela Catalogue_                            | Alex Kister                          |
| [`3.jpg`](./The%20Purgatory/images/pictures/3.jpg)   | _Everywhere at the End of Time_                    | The Caretaker (Leyland Kirby)        |
| [`4.jpg`](./The%20Purgatory/images/pictures/4.jpg)   | _Too Many Cooks_                                   | Casper Kelly / Adult Swim            |
| [`5.jpg`](./The%20Purgatory/images/pictures/5.jpg)   | _Sally Face_                                       | Steve Gabry / Portable Moose         |
| [`6.jpg`](./The%20Purgatory/images/pictures/6.jpg)   | 2018 Hawaii false missile alert                    | news photograph                      |
| [`7.jpg`](./The%20Purgatory/images/pictures/7.jpg)   | _No, I'm not a Human_                              | Trioskaz / Critical Reflex           |
| [`8.jpg`](./The%20Purgatory/images/pictures/8.jpg)   | _OMORI_                                            | OMOCAT                               |
| [`9.jpg`](./The%20Purgatory/images/pictures/9.jpg)   | DEADCITIZEN                                        | DEADCITIZEN                          |
| [`10.jpg`](./The%20Purgatory/images/pictures/10.jpg) | _Danganronpa Another Episode: Ultra Despair Girls_ | Spike Chunsoft                       |
| [`11.jpg`](./The%20Purgatory/images/pictures/11.jpg) | Tereska, Poland, 1948                              | David "Chim" Seymour / Magnum Photos |
| [`12.jpg`](./The%20Purgatory/images/pictures/12.jpg) | _Iron Lung_                                        | David Szymanski                      |
| [`13.jpg`](./The%20Purgatory/images/pictures/13.jpg) | _Sesame Street_, episode 847                       | Sesame Workshop                      |

Some of the assets used here could not be traced back to their original creator. If your work appears in these websites, please contact me and I will credit it or remove it.
