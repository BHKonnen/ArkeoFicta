---
publish: true
created: 2026-12-13T12:05:40.113Z
modified: 2026-12-30T12:35:11.902Z
published: 2026-12-30T12:35:11.902Z
cssclasses:
  - arkeo-skills
resumen: Scholar training and spellcasting options in the common mastery tree.
---

# Scholar Mastery

[[Arkeo Skill Trees|← Index]] · [[Rules and Progression|Rules]]

**Common Masteries** · Provisional import from beta v0.5.

## Training

```mermaid
flowchart TD
    s33["Magic Initiate · 1 pt · repeatable"]
    style s33 fill:#172638,stroke:#d6b66a,color:#e8effa
    click s33 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Magic%20Initiate"
    s34["Learn Spell · 1 + spell lvl · repeatable"]
    style s34 fill:#172638,stroke:#d6b66a,color:#e8effa
    click s34 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Learn%20Spell"
    s35["Language Training · 1 pt"]
    style s35 fill:#172638,stroke:#d6b66a,color:#e8effa
    click s35 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Language%20Training"
    s36["Simple Language Studies · 1 pt · repeatable"]
    style s36 fill:#172638,stroke:#d6b66a,color:#e8effa
    click s36 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Simple%20Language%20Studies"
    s37["Advanced Language Studies · 2 pts · repeatable"]
    style s37 fill:#172638,stroke:#d6b66a,color:#e8effa
    click s37 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Advanced%20Language%20Studies"
    s38["Specialised Language Studies · 3 pts · repeatable"]
    style s38 fill:#172638,stroke:#d6b66a,color:#e8effa
    click s38 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Specialised%20Language%20Studies"
    s39["Study Plan · 1/2/3 per rank · repeatable"]
    style s39 fill:#172638,stroke:#d6b66a,color:#e8effa
    click s39 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Study%20Plan"
    s40["Extraneous Effort (INT/WIS) · 1 pt"]
    style s40 fill:#172638,stroke:#d6b66a,color:#e8effa
    click s40 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Extraneous%20Effort%20%28INT%2FWIS%29"
    s33 --> s34
    s35 --> s36
    s35 --> s37
    s35 --> s38
```

[[#Magic Initiate|Magic Initiate]] · [[#Learn Spell|Learn Spell]] · [[#Language Training|Language Training]] · [[#Simple Language Studies|Simple Language Studies]] · [[#Advanced Language Studies|Advanced Language Studies]] · [[#Specialised Language Studies|Specialised Language Studies]] · [[#Study Plan|Study Plan]] · [[#Extraneous Effort (INT/WIS)|Extraneous Effort (INT/WIS)]]

### Magic Initiate

> [!training]+ 1 pt · repeatable · Training
> **Unlocks:** [[#Learn Spell|Learn Spell]]
>
> Choose a class. Learn one cantrip of the chosen class.

> [!note]- Development notes · Draft
> 

### Learn Spell

> [!training]+ 1 + spell lvl · repeatable · Training
> **Requires:** [[#Magic Initiate|Magic Initiate]]
>
> Learn one eligible spell or cantrip of an initiated class. A spell costs 1 + its level; a cantrip costs 1.
> 
> Learn Magic Initiate to choose a class.

> Choose a class learned through Magic Initiate. Cantrips require no slots. To learn a leveled spell, you must have a Spellcasting or Pact Magic slot of that level or higher. These spells are always prepared, do not count against your prepared limit and use your own slots. This grants no slots or free casts.

> [!note]- Development notes · Draft
> 

### Language Training

> [!training]+ 1 pt · Training
> **Unlocks:** [[#Simple Language Studies|Simple Language Studies]], [[#Advanced Language Studies|Advanced Language Studies]], [[#Specialised Language Studies|Specialised Language Studies]]
>
> Learn one Common variant.

> [!note]- Development notes · Draft
> 

### Simple Language Studies

> [!training]+ 1 pt · repeatable · Training
> **Requires:** [[#Language Training|Language Training]]
>
> Learn one additional variant of a language you already know.

> [!note]- Development notes · Draft
> 

### Advanced Language Studies

> [!training]+ 2 pts · repeatable · Training
> **Requires:** [[#Language Training|Language Training]]
>
> Learn one Deresian or Sign variant.

> [!note]- Development notes · Draft
> 

### Specialised Language Studies

> [!training]+ 3 pts · repeatable · Training
> **Requires:** [[#Language Training|Language Training]]
>
> Learn one Planar or Source variant.

> [!note]- Development notes · Draft
> 

### Study Plan

> [!training]+ 1/2/3 per rank · repeatable · Training
>
> Choose an Intelligence or Wisdom skill and purchase each rank separately.

> A skill has one shared rank across Study Plan and Vocational Training. Count your existing proficiency first. Expertise costs 3 Training if already proficient.

> [!note]- Development notes · Draft
> 

### Extraneous Effort (INT/WIS)

> [!training]+ 1 pt · Training
>
> When you make an Intelligence or Wisdom ability check, you can use your reaction to reroll it. You then gain 1 level of exhaustion. Once per Long Rest, you can use this feature without gaining exhaustion.

> [!note]- Development notes · Draft
> 

## Spellcasting

```mermaid
flowchart TD
    s41["Improvised Components · 1 pt"]
    style s41 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s41 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Improvised%20Components"
    s42["Extraneous Casting · 1 pt"]
    style s42 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s42 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Extraneous%20Casting"
    s43["Performative Casting · 2 pts"]
    style s43 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s43 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Performative%20Casting"
    s44["Arcane Feint · 1 pt"]
    style s44 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s44 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Arcane%20Feint"
    s45["Adjust Arcana · 2 pts"]
    style s45 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s45 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Adjust%20Arcana"
    s46["Redirect Arcana · 2 pts"]
    style s46 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s46 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Redirect%20Arcana"
    s47["Power Burst · 2/2 pts"]
    style s47 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s47 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Power%20Burst"
    s48["Routine Spellcasting · 2/3/4 pts"]
    style s48 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s48 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Routine%20Spellcasting"
    s49["Extraneous Spell · 1 pt"]
    style s49 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s49 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Extraneous%20Spell"
    s50["Arcane Advantage · 1 pt"]
    style s50 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s50 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Arcane%20Advantage"
    s41 --> s42
    s42 --> s43
    s44 --> s45
    s45 --> s46
    s47 --> s48
    s47 --> s49
```

[[#Improvised Components|Improvised Components]] · [[#Extraneous Casting|Extraneous Casting]] · [[#Performative Casting|Performative Casting]] · [[#Arcane Feint|Arcane Feint]] · [[#Adjust Arcana|Adjust Arcana]] · [[#Redirect Arcana|Redirect Arcana]] · [[#Power Burst|Power Burst]] · [[#Routine Spellcasting|Routine Spellcasting]] · [[#Extraneous Spell|Extraneous Spell]] · [[#Arcane Advantage|Arcane Advantage]]

### Improvised Components

> [!minor]+ 1 pt · Minor
> **Unlocks:** [[#Extraneous Casting|Extraneous Casting]]
>
> Replace a spell's material component with another component or magic item of equal or greater value. If the spell consumes the component, the replacement is consumed too.

> [!note]- Development notes · Draft
> 

### Extraneous Casting

> [!minor]+ 1 pt · Minor
> **Requires:** [[#Improvised Components|Improvised Components]]
> **Unlocks:** [[#Performative Casting|Performative Casting]]
>
> You can replace one type of component from a spell if the component has no cost. You then gain 1 level of exhaustion per component removed. Once per Long Rest, you can remove one component without gaining exhaustion for it.

> [!note]- Development notes · Draft
> 

### Performative Casting

> [!minor]+ 2 pts · Minor
> **Requires:** [[#Extraneous Casting|Extraneous Casting]]
> **Investment:** 4 pts in tree
>
> Requires 4 pts in tree
> 
> You can mask the components of your spell in regular speech and movement. Anyone attempting to notice your casting does so at disadvantage, and they automatically fail unless they were actively paying attention to you.

> [!note]- Development notes · Draft
> 

### Arcane Feint

> [!minor]+ 1 pt · Minor
> **Unlocks:** [[#Adjust Arcana|Adjust Arcana]]
>
> When you miss a creature with a spell attack, or when every target of one of your spells succeeds on its saving throw against it, one of those creatures of your choice has disadvantage on its next attack roll before the end of its next turn.

> [!note]- Development notes · Draft
> 

### Adjust Arcana

> [!minor]+ 2 pts · Minor
> **Requires:** [[#Arcane Feint|Arcane Feint]]
> **Investment:** 4 pts in tree
> **Unlocks:** [[#Redirect Arcana|Redirect Arcana]]
>
> Requires 4 pts in tree
> 
> Once per turn, when you miss a creature with a spell attack, or when every target of one of your spells succeeds on its saving throw against it, choose one benefit until the end of your next turn: you have advantage on your next spell attack roll with a spell of the same level or lower, or one of those creatures has disadvantage on its next saving throw against one of your spells of the same level or lower.

> [!note]- Development notes · Draft
> 

### Redirect Arcana

> [!minor]+ 2 pts · Minor
> **Requires:** [[#Adjust Arcana|Adjust Arcana]]
> **Investment:** 4 pts in tree
>
> Requires 4 pts in tree
> 
> Once per turn, when you miss a creature with a spell attack, or when every target of one of your spells succeeds on its saving throw against it, you can immediately cast a cantrip with a casting time of one action against that creature or one of those targets.

> [!note]- Development notes · Draft
> 

### Power Burst

> [!minor]+ 2/2 pts · Minor
> **Unlocks:** [[#Routine Spellcasting|Routine Spellcasting]], [[#Extraneous Spell|Extraneous Spell]]
>
> Requires step 2: 8 pts in tree
> 
> When you cast a spell that deals damage, you can expend an additional spell slot to increase the size of the spell's damage dice by one (for example, d6 to d8). Step 1: the additional slot is one level lower than the spell's level (minimum 1st level). Step 2: the additional slot's level is half the spell's level, rounded down (minimum 1st level).
> 
> 1\. Extra slot one level lower 2 pts
> 
> 2\. Extra slot of half the spell level 2 pts

> [!note]- Development notes · Draft
> 

### Routine Spellcasting

> [!minor]+ 2/3/4 pts · Minor
> **Requires:** [[#Power Burst|Power Burst]]
>
> Requires step 1: 4 pts in tree, step 2: 8 pts in tree, step 3: 12 pts in tree
> 
> All your spells of lower level are upcasted to the highest level unlocked. This does not convert your lower level slots into higher level ones. Unlock in order, to a maximum of level 4.
> 
> 1\. Level 2 2 pts
> 
> 2\. Level 3 3 pts
> 
> 3\. Level 4 4 pts

> [!note]- Development notes · Draft
> 

### Extraneous Spell

> [!minor]+ 1 pt · Minor
> **Requires:** [[#Power Burst|Power Burst]]
> **Investment:** 8 pts in tree
>
> Requires 8 pts in tree
> 
> When you deal damage with a spell, you can use your reaction to deal the maximum damage instead of rolling the spell's damage dice. You then gain 2 levels of exhaustion (3 levels if the spell affects multiple targets).

> [!note]- Development notes · Draft
> 

### Arcane Advantage

> [!minor]+ 1 pt · Minor
> **Investment:** 4 pts in tree
>
> Requires 4 pts in tree
> 
> Whenever you have advantage on an attack, you can trade it for giving disadvantage on a save of your next cast spell.

> [!note]- Development notes · Draft
> 

## Extrasensory

```mermaid
flowchart TD
    s51["Spell Recognition · 1 pt"]
    style s51 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s51 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Spell%20Recognition"
    s52["Quick Arcane Notation · 1 pt"]
    style s52 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s52 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Quick%20Arcane%20Notation"
    s53["Darkvision · 1 pt"]
    style s53 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s53 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Darkvision"
    s54["Superior Darkvision · 1 pt"]
    style s54 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s54 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Superior%20Darkvision"
    s55["Shadowsight · 2 pts"]
    style s55 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s55 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Shadowsight"
    s56["Truesight · 3/3 pts"]
    style s56 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s56 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Truesight"
    s57["Tremorsense · 2/2 pts"]
    style s57 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s57 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Tremorsense"
    s58["Blindsight · 2/2 pts"]
    style s58 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s58 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Blindsight"
    s59["Innate Arcane Sense · 3 pts"]
    style s59 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s59 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Innate%20Arcane%20Sense"
    s60["Sense Latent Arcana · 1 pt"]
    style s60 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s60 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Sense%20Latent%20Arcana"
    s61["Arcane Appraisal · 1 pt"]
    style s61 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s61 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Arcane%20Appraisal"
    s62["Threat Assessment · 2 pts"]
    style s62 fill:#172638,stroke:#70c7ba,color:#e8effa
    click s62 "obsidian://open?file=Arkeo%20Skill%20Trees%2FCommon%20Masteries%2FScholar%20Mastery%23Threat%20Assessment"
    s51 --> s52
    s53 --> s54
    s53 --> s55
    s55 --> s56
    s58 --> s56
    s57 --> s58
    s59 --> s60
    s60 --> s61
    s60 --> s62
```

[[#Spell Recognition|Spell Recognition]] · [[#Quick Arcane Notation|Quick Arcane Notation]] · [[#Darkvision|Darkvision]] · [[#Superior Darkvision|Superior Darkvision]] · [[#Shadowsight|Shadowsight]] · [[#Truesight|Truesight]] · [[#Tremorsense|Tremorsense]] · [[#Blindsight|Blindsight]] · [[#Innate Arcane Sense|Innate Arcane Sense]] · [[#Sense Latent Arcana|Sense Latent Arcana]] · [[#Arcane Appraisal|Arcane Appraisal]] · [[#Threat Assessment|Threat Assessment]]

### Spell Recognition

> [!minor]+ 1 pt · Minor
> **Unlocks:** [[#Quick Arcane Notation|Quick Arcane Notation]]
>
> When a creature you can see casts a spell, use your reaction to identify the spell and its school.

> [!note]- Development notes · Draft
> 

### Quick Arcane Notation

> [!minor]+ 1 pt · Minor
> **Requires:** [[#Spell Recognition|Spell Recognition]]
>
> When you identify a spell you don't know with Spell Recognition, you can memorize its properties to research it later.

> [!note]- Development notes · Draft
> 

### Darkvision

> [!minor]+ 1 pt · Minor
> **Unlocks:** [[#Superior Darkvision|Superior Darkvision]], [[#Shadowsight|Shadowsight]]
>
> Gain 60 feet of darkvision. This adds to any darkvision you already have, such as from your race.

> [!note]- Development notes · Draft
> 

### Superior Darkvision

> [!minor]+ 1 pt · Minor
> **Requires:** [[#Darkvision|Darkvision]]
>
> Gain 60 more feet of darkvision.

> [!note]- Development notes · Draft
> 

### Shadowsight

> [!minor]+ 2 pts · Minor
> **Requires:** [[#Darkvision|Darkvision]]
> **Investment:** 4 pts in tree
> **Unlocks:** [[#Truesight|Truesight]]
>
> Requires 4 pts in tree
> 
> Your darkvision sees normally in magical darkness.

> [!note]- Development notes · Draft
> 

### Truesight

> [!minor]+ 3/3 pts · Minor
> **Requires:** [[#Shadowsight|Shadowsight]], [[#Blindsight|Blindsight]]
>
> Requires step 1: 8 pts in tree, step 2: 12 pts in tree
> 
> See through illusions and into other planes.
> 
> 1\. 15 ft truesight 3 pts
> 
> 2\. +15 ft truesight (30 ft total) 3 pts

> [!note]- Development notes · Draft
> 

### Tremorsense

> [!minor]+ 2/2 pts · Minor
> **Unlocks:** [[#Blindsight|Blindsight]]
>
> Sense vibrations through the ground and other surfaces you touch.
> 
> 1\. 15 ft tremorsense 2 pts
> 
> 2\. +15 ft tremorsense (30 ft total) 2 pts

> [!note]- Development notes · Draft
> 

### Blindsight

> [!minor]+ 2/2 pts · Minor
> **Requires:** [[#Tremorsense|Tremorsense]]
> **Investment:** 4 pts in tree
> **Unlocks:** [[#Truesight|Truesight]]
>
> Requires 4 pts in tree
> 
> Perceive your surroundings without sight.
> 
> 1\. 15 ft blindsight 2 pts
> 
> 2\. +15 ft blindsight (30 ft total) 2 pts

> [!note]- Development notes · Draft
> 

### Innate Arcane Sense

> [!minor]+ 3 pts · Minor
> **Unlocks:** [[#Sense Latent Arcana|Sense Latent Arcana]]
>
> You can cast Detect Magic as a ritual that takes 1 minute instead of the normal ritual time. Once per Long Rest, you can cast it as an action.

> [!note]- Development notes · Draft
> 

### Sense Latent Arcana

> [!minor]+ 1 pt · Minor
> **Requires:** [[#Innate Arcane Sense|Innate Arcane Sense]]
> **Unlocks:** [[#Arcane Appraisal|Arcane Appraisal]], [[#Threat Assessment|Threat Assessment]]
>
> While Detect Magic is active, you can study a creature for 1 minute to learn the level of the highest-level spell it can cast.

> [!note]- Development notes · Draft
> 

### Arcane Appraisal

> [!minor]+ 1 pt · Minor
> **Requires:** [[#Sense Latent Arcana|Sense Latent Arcana]]
>
> When you study a creature with Sense Latent Arcana, you also learn the rarity of each magic item it carries.

> [!note]- Development notes · Draft
> 

### Threat Assessment

> [!minor]+ 2 pts · Minor
> **Requires:** [[#Sense Latent Arcana|Sense Latent Arcana]]
>
> When you study a creature with Sense Latent Arcana, you can keep studying it: after 1 more minute you learn its damage resistances and immunities, after another minute its condition immunities, and after another minute its damage vulnerabilities.

> [!note]- Development notes · Draft
> 

