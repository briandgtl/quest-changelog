// Newest first. Each stable ID also names the MP4, GIF, poster and thumbnail.
const changes = [
  {
    id: 'writer-refresh', date: '2027-01-01', version: '2.70.2', category: 'Interface', title: 'Quest Writer follows game changes', seconds: 5, audio: false,
    description: 'Quest Writer 2.16 refreshes its reference when you open it and as you add or edit game assets. The new catalog waits for you to finish typing or close an open form. Your story edits stay separate.',
    note: 'Staged gameplay at normal speed. The inset shows the refreshed Writer image for each helmet. Silent clip.'
  },
  {
    id: 'closer-view', date: '2027-01-01', version: '2.70.2', category: 'World', title: 'A closer view on the road', seconds: 5, audio: false,
    description: 'The default outdoor camera makes your hero and the scenery 10% larger. Scroll down one step for the wide view. Your controls stay the same size.',
    note: 'Staged gameplay at normal speed. The view switches from the previous framing to the new default before the hero starts moving. Silent clip.'
  },
  {
    id: 'fitted-helms', date: '2027-01-01', version: '2.70.1', category: 'Weapons', title: 'Closer-fitting helms and shoulder plates', seconds: 6, audio: false,
    description: 'The Warrior’s crown, the Paladin’s winged helm and the Necro-Knight’s horned visor now fit closer to the head. Smaller shoulder plates follow the curve of each sleeve.',
    note: 'Staged close-ups at normal speed. Silent clip.'
  },
  {
    id: 'fitted-hoods', date: '2027-01-01', version: '2.70.1', category: 'Weapons', title: 'Hoods, hat brims and feathers', seconds: 6, audio: false,
    description: 'The Ranger and Rogue wear closer-fitting hoods that leave more of the face in view. The Mage keeps a broad brim, and the Ranger’s shorter feathers leave room for the quiver.',
    note: 'Staged close-ups at normal speed. Silent clip.'
  },
  {
    id: 'steady-daggers', date: '2027-01-01', version: '2.70.1', category: 'Movement', title: 'Steadier hands with paired daggers', seconds: 6, audio: false,
    description: 'The Rogue can wait with both daggers drawn without the elbows repeatedly snapping back. Watch the wrists as Violet Dancers give way to Glass Fangs.',
    note: 'Staged idle poses at normal speed. Silent clip.'
  },
  {
    id: 'bow-and-shield-rest', date: '2027-01-01', version: '2.70.1', category: 'Movement', title: 'Holding a bow or shield at rest', seconds: 8, audio: false,
    description: 'The Ranger’s bow arm and the Warrior’s shield arm settle smoothly as they stand guard. Breathing and small shifts of weight still move the hands.',
    note: 'Staged idle poses at normal speed. Silent clip.'
  },
  {
    id: 'warrior-legends', date: '2027-01-01', version: '2.70.0', category: 'Weapons', title: 'Warrior · Three griffin sets', seconds: 6, audio: false,
    description: 'All 211 legendary items now have individual models. The Warrior pairs Cinderbrand with Riftwall, takes up the Stormglass greatsword, then switches to Sunhawk and First Light.',
    note: 'Staged equipment showcase at normal speed. Silent clip.'
  },
  {
    id: 'paladin-legends', date: '2027-01-01', version: '2.70.0', category: 'Weapons', title: 'Paladin · Hammers and sun plate', seconds: 6, audio: false,
    description: 'Final Verdict has a round striking face. Sunspire has a broad, square head. Between them, Frostguard shows the blue Legion plate with a two-handed sword.',
    note: 'Staged equipment showcase at normal speed. Silent clip.'
  },
  {
    id: 'mage-legends', date: '2027-01-01', version: '2.70.0', category: 'Weapons', title: 'Mage · Three schools of magic', seconds: 6, audio: false,
    description: 'The open circle of Meridian gives way to Wintermoon and the prongs of Rimecrown. Each mantle has its own cut, from the dark Starfall robes to the pale Whiteout set.',
    note: 'Staged equipment showcase at normal speed. Silent clip.'
  },
  {
    id: 'rogue-legends', date: '2027-01-01', version: '2.70.0', category: 'Weapons', title: 'Rogue · Three pairs of daggers', seconds: 6, audio: false,
    description: 'Red Ledger, Violet Dancers and Glass Fangs each have their own blades, grips and matching armor. When the knives are put away, their guards sit against the belt and the points clear the coat.',
    note: 'Staged equipment showcase at normal speed. Silent clip.'
  },
  {
    id: 'ranger-legends', date: '2027-01-01', version: '2.70.0', category: 'Weapons', title: 'Ranger · Four legendary longbows', seconds: 8, audio: false,
    description: 'Frostfang, Nightglass, Galeplume and Thornwake each have a distinct bow shape and matching Leaf Mantle. The fourth set brings the green hood and leafy edges of Wildwood.',
    note: 'Staged equipment showcase at normal speed. Silent clip.'
  },
  {
    id: 'necro-knight-legends', date: '2027-01-01', version: '2.70.0', category: 'Weapons', title: 'Necro-Knight · Ribs and runeblades', seconds: 6, audio: false,
    description: 'Blood Tithe and Bone Choir frame a look at the hooked blade of Sunken Crescent. The three sets pair their weapons with different rib plates, helms, rings and amulets.',
    note: 'Staged equipment showcase at normal speed. Silent clip.'
  },
  {
    id: 'sword-draw', date: '2027-01-01', version: '2.69.5', category: 'Weapons', title: 'Over the shoulder', seconds: 4, audio: false,
    description: 'The Warrior lifts the elbow and turns the palm outward to draw a one-handed sword. The sleeve stays smooth as the blade comes forward and settles back into place.',
    note: 'Staged draw and return at half speed. Silent clip.'
  },
  {
    id: 'back-draw', date: '2027-01-01', version: '2.69.5', category: 'Weapons', title: 'A smoother reach behind the back', seconds: 6, audio: false,
    description: 'Two-handed swords, runeblades and the scythe come off the back without twisting the forearm. The Ranger also keeps a hand on the bow as it settles behind the shoulder.',
    note: 'Staged greatsword and scythe draws at half speed. Silent clip.'
  },
  {
    id: 'sleeve-shields', date: '2027-01-01', version: '2.69.5', category: 'Weapons', title: 'Shields rest on the forearm', seconds: 3, audio: false,
    description: 'Shields sit against the sleeve and glove, with the strap fitted to the arm. Town guards wear their lion shields the same way.',
    note: 'Staged close-up of the Warrior’s shield at normal speed. Silent clip.'
  },
  {
    id: 'axe-return', date: '2027-01-01', version: '2.69.5', category: 'Weapons', title: 'A smoother return for the axe', seconds: 3, audio: false,
    description: 'The Warrior’s wrist turns gradually as the one-handed axe goes back over the shoulder. The Mage uses the same motion to put away a staff or wand.',
    note: 'Staged axe return at half speed. Silent clip.'
  },
  {
    id: 'belted-knives', date: '2027-01-01', version: '2.69.5', category: 'Weapons', title: 'Room for both daggers', seconds: 3, audio: false,
    description: 'The Rogue’s daggers sit farther out over leg armor and more upright beside a cloak. The hands swing clear of the hilts on the run.',
    note: 'Staged close-up at normal speed. Silent clip.'
  },
  {
    id: 'rune-stride', date: '2027-01-01', version: '2.69.5', category: 'Movement', title: 'Runeblades on the move', seconds: 3, audio: false,
    description: 'The Necro-Knight keeps both blades pointed forward, low enough to clear the face as the arms swing past the hips.',
    note: 'Staged run at normal speed. Silent clip.'
  },
  {
    id: 'rogue-stride', date: '2027-01-01', version: '2.69.5', category: 'Movement', title: 'A firmer grip on the run', seconds: 3, audio: false,
    description: 'The Rogue keeps both knives in closed fists through each stride. The arms swing past the hips and ease into the next attack.',
    note: 'Staged run at normal speed. Silent clip.'
  },
  {
    id: 'steady-run', date: '2027-01-01', version: '2.69.5', category: 'Movement', title: 'A steadier run', seconds: 4, audio: false,
    description: 'Male characters land with their feet farther apart, turn their hips less and keep their elbows clear of their ribs. Walking and travel speeds stay the same.',
    note: 'Staged jog into a sprint at normal speed. Silent clip.'
  },
  {
    id: 'open-visors', date: '2027-01-01', version: '2.69.5', category: 'Weapons', title: 'The Necro-Knight’s visor', seconds: 5, audio: false,
    description: 'The face skull is gone from Rare, Epic and Legendary helms. The visor and glowing eye slits are visible between the horns. Chest, shoulder and belt skulls stay in place.',
    note: 'Staged close-ups at normal speed, from Rare to Legendary. Silent clip.'
  },
  {
    id: 'instant-pickup', aspect: '208 / 201', date: '2027-01-01', version: '2.69.4', category: 'Interface', title: 'Start Codex when you send', seconds: 9, audio: false,
    description: 'Send to Codex in Quest Writer 2.15 starts a background run right away. Follow the request through review while you keep writing. If the launch fails, the request stays queued for the scheduled check.',
    note: 'Staged demonstration with a simulated worker. Writer status labels appear above live gameplay as a sample letter changes. Timing is illustrative. Normal speed, silent clip.'
  },
  {
    id: 'unsent-changes', aspect: '208 / 201', date: '2027-01-01', version: '2.69.4', category: 'Interface', title: 'Unsent changes in Quest Writer', seconds: 9, audio: false,
    description: 'A red dot beside Codex Inbox shows edits you haven’t sent from the current story. Saving keeps the dot. Send the story or undo the edits to clear it. The number still counts open requests and reviews.',
    note: 'Staged example at normal speed. The Quest Writer 2.14 sidebar appears above the game as a sample book edit moves from draft to request to the reader. Silent clip.'
  },
  {
    id: 'storm-duel', date: '2026-12-31', version: '2.69.4', category: 'Combat', title: 'Frame timing in a storm', seconds: 4, audio: false,
    description: 'Fights take less time to animate. On Mac, Quest keeps the next frame on schedule even when the last one barely finished in time. Rain, shadows and the 32-bit filter stay on at 4K High.',
    note: 'Staged fight at normal speed. Silent preview recorded at a fixed 60 fps. Performance tested separately at 3840 × 2160.'
  },
  {
    id: 'window-sun', date: '2026-12-31', version: '2.69.3', category: 'World', title: 'Sunlight through windows and broken roofs', seconds: 6, audio: false,
    description: 'Step into a sunbeam and watch it catch your face, clothes and gear. The same light falls on other people and furniture, even through broken shutters and missing roof tiles in abandoned buildings. With shadows on, your shadow moves across the floor.',
    note: 'Staged walk through the observatory and the Abandoned Inn at normal speed. Silent clip.'
  },
  {
    id: 'edit-lore-books', date: '2026-12-31', version: '2.69.2', category: 'Interface', title: 'Edit the books of Andar', seconds: 15.5, audio: false,
    description: 'Quest Writer’s Lore Books shelf brings together 35 collected writings, eight Annals and the island dedication. Change a title, credit or passage and Game Link refreshes the open page. Restoring a book keeps the clues you found.',
    note: 'Staged Game Link playtest with sample text. The original dedication returns at the end. Normal speed, silent clip.'
  },
  {
    id: 'orren-at-the-well', date: '2026-12-31', version: '2.69.2', category: 'Interface', title: 'Meet Orren at the well', seconds: 16, audio: false,
    description: 'Select Orren Pike after Mara in Quest Writer to open The Empty Cradle or find his investigation, Twelve Empty Saddles. In the main quest, ask Orren about Kit to earn 530 XP and follow the lead to Geoff at the inn.',
    note: 'Staged quest playtest with a temporary hero. Normal speed, silent clip.'
  },
  {
    id: 'hammer-stance', date: '2026-12-31', version: '2.69.1', category: 'Weapons', title: 'A steadier hammer grip', seconds: 3, audio: false,
    description: 'With Original proportions, the Paladin holds the war hammer a little farther forward. The supporting elbow clears the ribs as you start to run.',
    note: 'Staged Paladin movement at normal speed. Silent clip.'
  },
  {
    id: 'travel-pace', date: '2026-12-31', version: '2.69.1', category: 'Movement', title: 'A steadier pace', seconds: 6, audio: false,
    description: 'All six classes now jog and sprint 10% slower. Shorter strides keep the same footfall rhythm. Your gear still sets how long you can sprint.',
    note: 'Staged run toward Thelm at normal speed. The Paladin starts sprinting partway down the road. Silent clip.'
  },
  {
    id: 'shrine-roads', date: '2026-12-31', version: '2.69.1', category: 'World', title: 'Clear paths around the shrines', seconds: 8, audio: false,
    description: 'Nell, Cob and Linn now stand clear of the shrine paths. The Eclipse Island road curves around the memorial and meets the ferry walk. Travel between regions also loads more reliably.',
    note: 'Four staged runs at normal speed. Silent clip.'
  },
  {
    id: 'softer-lines', date: '2026-12-31', version: '2.69.1', category: 'World', title: 'Softer light and shadow', seconds: 6, audio: false,
    description: 'The fine lines on stonework, furniture and figures are 10% softer. Bright corners and dark seams still follow the same one-pixel grid.',
    note: 'Staged in-game camera tour at normal speed. Silent clip.'
  },
  {
    id: 'opening-quest', date: '2026-12-31', version: '2.69.0', category: 'Interface', title: 'From Henry’s farm to Mara', seconds: 12, audio: false,
    description: 'Open the first chapter in Quest Writer and follow Henry’s directions to Elder Alden, then find Mara at the millpond. You can read and edit all three conversations or jump straight to either quest giver.',
    note: 'Two staged in-game playtests at normal speed. The cut skips the walk to the Keep and back. Silent clip.'
  },
  {
    id: 'codex-inbox', date: '2026-12-31', version: '2.69.0', category: 'Interface', title: 'A new lead in the ledger', seconds: 10, audio: false,
    description: 'Iven finds a page with your name on it. This version of The Salt Ledger came through the new Codex Inbox in Quest Writer. Send a revision, check the result and keep it or restore the previous game.',
    note: 'Staged test of a submitted example quest at normal speed. Silent clip.'
  },
  {
    id: 'inside-the-halls', date: '2026-12-31', version: '2.69.0', category: 'World', title: 'Inside the halls of Andar', seconds: 26, audio: false,
    description: 'Explore 17 new interiors. Walk between the abbey pews, find the telescope at Ninth Lamp and follow the grain sacks to the millstone. The forts reflect their region, with different supplies at each stop.',
    note: 'Staged in-game camera tour at normal speed. Silent clip.'
  },
  {
    id: 'regional-keeps', date: '2026-12-31', version: '2.69.0', category: 'World', title: 'Four landmarks of Andar', seconds: 8, audio: false,
    description: 'Look for the blue domes of Ninth Lamp, the clock tower of Tithecross Weigh Hall, the cliffside abbey and the ice-blue Crown of Frost. New lanes lead to four college buildings at Ninth Lamp.',
    note: 'Staged in-game camera tour at normal speed. Silent clip.'
  },
  {
    id: 'painted-attacks', date: '2026-12-31', version: '2.69.0', category: 'Combat', title: 'Horses made of light', seconds: 5, audio: false,
    description: 'Golden horses charge with the Paladin’s lance. Watch dust ripple out from the Warrior’s roar and fire scatter as the Mage’s meteor lands. All 35 abilities, charged attacks and hits have new effects.',
    note: 'Three staged encounters at normal speed. Silent clip.'
  },
  {
    id: 'edge-lines', date: '2026-12-31', version: '2.69.0', category: 'World', title: 'Fine lines in stone and steel', seconds: 6, audio: false,
    description: 'Light catches the edges of arches, shelves and armor. Thin shadows separate the hero from nearby walls and pick out the tools and goods inside shops.',
    note: 'Staged in-game camera tour at normal speed. Silent clip.'
  },
  {
    id: 'area-albums', aspect: '1 / 1', date: '2026-12-31', version: '2.69.0', category: 'Audio', title: 'The music of Andar', seconds: 6, audio: true,
    description: 'Find all 24 Quest recordings in Music Studio. Browse the six regions, Eclipse Island and the title themes, play an album in order, or select a track to mix and assign it. Sound Studio keeps effects, voices and ambience.',
    note: 'Staged walk down the harbor steps at normal speed. Turn on sound to hear Thelm Harbor from the Eyr album, assigned to Thelm through Game Link.'
  },
  {
    id: 'branching-paths', aspect: '13 / 18', date: '2026-12-31', version: '2.68.0', category: 'Interface', title: 'Draw your own quest paths', seconds: 10, audio: false,
    description: 'Drag quests, steps and dialogue cards in Quest Writer 2.10. Connect the blue dots to add choices, bring paths back together or unlock a follow-up quest on one route. The game remembers your choice and pays only the rewards you earn.',
    note: 'Staged playtest at normal speed. After Iven’s opening step, the player questions the ferryman and skips the reward at the mooring post.'
  },
  {
    id: 'story-flowcharts', aspect: '13 / 18', date: '2026-12-31', version: '2.67.0', category: 'Interface', title: 'Story and quest flowcharts', seconds: 8, audio: false,
    description: 'Open Flowchart in Quest Writer 2.9 to follow chapter prerequisites, quest steps and conversation branches. Select a reply to edit it or choose Playtest to jump to the quest giver.',
    note: 'Staged playtest at normal speed. Accept Iven’s request in The Salt Ledger to reveal the first objective and rewards.'
  },
  {
    id: 'studio-choir', aspect: '1 / 1', date: '2026-12-31', version: '2.67.0', category: 'Audio', title: 'Voices in Music Studio', seconds: 9, audio: true,
    description: 'Try male voices, female voices or a full choir in Quest Writer 2.9. Choose Choir, Forest or Battle for an editable starting point. Listen to instruments and effects before adding them, then adjust volume and balance.',
    note: 'Turn on sound for Chapel Echoes. Three vocal parts sing Ah, Oh and Ooh in a staged Frost giant fight at normal speed.'
  },
  {
    id: 'orchestral-percussion', aspect: '1 / 1', date: '2026-12-31', version: '2.67.0', category: 'Audio', title: 'Orchestral percussion', seconds: 9, audio: true,
    description: 'Write for timpani, bass drum, snare, cymbals and tubular bells in Quest Writer 2.8. Give a drum its own track for rolls and crescendos, or switch the Drums track to the Orchestral kit.',
    note: 'Turn on sound to hear The Iron Watch in a staged Ghoul fight at normal speed.'
  },
  {
    id: 'strings-and-winds', aspect: '1 / 1', date: '2026-12-31', version: '2.67.0', category: 'Audio', title: 'Strings and woodwinds', seconds: 9, audio: true,
    description: 'Write for violin, viola, cello, piccolo, flute, oboe, clarinet and bassoon in Quest Writer 2.7. Choose a full string or woodwind section for a layered sound, or ask Generate for individual parts.',
    note: 'Turn on sound for Above the Tide. Violin and flute trade the melody over viola, cello and the full string section. Staged Captain Ruskett fight at normal speed.'
  },
  {
    id: 'studio-horns', aspect: '1 / 1', date: '2026-12-31', version: '2.67.0', category: 'Audio', title: 'Horns in Music Studio', seconds: 9, audio: true,
    description: 'Pick French horn, trumpet, trombone, war horn or a brass section in Quest Writer 2.6. Play them on the piano roll or ask Generate for a trumpet melody with French horn chords and trombone bass.',
    note: 'Turn on sound to hear all five voices in The Gatehouse Guard. Staged Bone knight encounter at normal speed.'
  },
  {
    id: 'music-studio', aspect: '1 / 1', date: '2026-12-31', version: '2.67.0', category: 'Audio', title: 'Write the soundtrack', seconds: 8, audio: true,
    description: 'Compose a 32-bit score in Music Studio, arrange up to eight tracks, then set a loop point so the opening plays just once. Assign the mix to a boss, quest or place and export an album with individual instrument stems.',
    note: 'Staged Frost giant fight at normal speed. Turn on sound to hear Beneath the Ice, an original Quest Writer score. The opening bar plays once.'
  },
  {
    id: 'legendary-flavor', aspect: '9 / 5', date: '2026-12-31', version: '2.67.0', category: 'Weapons', title: 'A story for every legendary', seconds: 6, audio: false,
    description: 'All 211 legendary items now have their own hover lines. Open Items in Quest Writer, choose a piece, then edit Flavor text on its Lore tab. The 57 legendary accessories also have individual stories to read in Quest.',
    note: 'Two stills from staged inventory playtests show the Hail Pendant and Aftershock Signet. Silent.'
  },
  {
    id: 'weapon-hover', aspect: '9 / 5', date: '2026-12-31', version: '2.66.0', category: 'Weapons', title: 'A line for every weapon', seconds: 6, audio: false,
    description: 'Hover over a weapon in your inventory or Quest Writer to read its flavor text. All 133 weapons now have their own lines, from a common sword to a legendary bow.',
    note: 'Two stills from staged inventory playtests show the Eclipse 2H War Hammer and Gale Longbow. Silent.'
  },
  {
    id: 'sound-assignments', aspect: '1 / 1', date: '2026-12-31', version: '2.66.0', category: 'Audio', title: 'Choose the sound of a fight', seconds: 4.5, audio: true,
    description: 'Sound Studio highlights the selected track. Save the mix, then use Attack, Enemy or Boss to choose a weapon, skill or individual move. Add more uses to share one sound across fights.',
    note: 'Staged Wolf playtest at normal speed. Listen for a sword with the swing and impact of an axe, and a separate cue for the Wolf bite. Music and ambience are muted.'
  },
  {
    id: 'enemy-playtest', aspect: '1 / 1', date: '2026-12-31', version: '2.65.0', category: 'Interface', title: 'Fight any enemy or boss', seconds: 7, audio: false,
    description: 'Choose Playtest on an enemy in Quest Writer to fight it alone in the Crown Acres. You start with a Warrior at its level. Choose Rematch in the upper right to try again, or pick your next opponent in Writer.',
    note: 'Staged playtests with isolated saves. A level 1 Wolf and the level 40 Frost giant boss face the Warrior at normal speed. Silent.'
  },
  {
    id: 'gear-playtest', aspect: '1 / 1', date: '2026-12-31', version: '2.64.0', category: 'Interface', title: 'Try gear in the Crown Acres', seconds: 8, audio: false,
    description: 'Choose Playtest on a weapon, shield or armor piece in Quest Writer. A temporary hero arrives wearing your selection. Click the gear panel to inspect it, then land the first hit to start sparring.',
    note: 'Staged playtest with isolated saves. Two in-game stills show the Ranger’s arrival and Frostfang’s stats, followed by a close view of combat at normal speed. Silent.'
  },
  {
    id: 'legendary-lore', aspect: '10 / 9', date: '2026-12-31', version: '2.63.0', category: 'Interface', title: 'A story in every legendary set', seconds: 18, audio: false,
    description: 'Hover over a legendary item for a line of flavor text. Inspect it and open Lore to read the rest. Each of the 114 armor pieces, 37 weapons and three shields has a story you can edit in Quest Writer.',
    note: 'Staged inventory playtest. Four stills show Details and Lore for the Hail Hood and Frostfang. Silent.'
  },
  {
    id: 'quest-jump', aspect: '9 / 10', date: '2026-12-31', version: '2.63.0', category: 'Interface', title: 'Jump straight to the quest giver', seconds: 10, audio: false,
    description: 'Choose Playtest on a quest in Quest Writer 2.1 to appear beside its giver with a temporary hero. Quests without a giver start at the first objective or bounty board. In the map editor, tap a location to see its card, edit it or start a quest there.',
    note: 'Staged playtest with separate saves. Two stills show the arrival at Mara Reed’s house and the opening conversation of A Mother’s Fear. Silent.'
  },
  {
    id: 'writer-playtest', aspect: '8 / 9', date: '2026-12-31', version: '2.62.0', category: 'Interface', title: 'Play a story from Quest Writer', seconds: 9, audio: false,
    description: 'Iven has a gap in his ledger. Choose a reply, then check your first objective and the reward in Thelm. Quest Writer 2.0 can send a story straight to the local game, keep it in sync and restore an earlier version.',
    note: 'Staged playtest with separate saves. Three stills from the in-game Writer menu show the chapter list, a conversation and an accepted quest. Silent.'
  },
  {
    id: 'legendary-lines', aspect: '148 / 115', date: '2026-12-31', version: '2.62.0', category: 'Weapons', title: 'The voice of Frostfang', seconds: 8, audio: false,
    description: 'Each of the 37 legendary weapons and three named shields has its own line of flavor text. Read it beneath the weapon effect in your inventory.',
    note: 'Staged inventory close-up. A Writer edit appears first. Reverting brings back the original line while the bow keeps its stats. Silent.'
  },
  {
    id: 'quest-reshoot', date: '2026-12-30', version: '2.61.1', category: 'World', title: 'Quest · Gameplay trailer 2.61.1', seconds: 122, audio: true, mediaRevision: 45,
    description: 'Kit’s boots are still under the bed. Follow his trail from the farm to Thelm, then watch all six classes change in stride. See the Ranger draw, the Rogue switch hands and the Necro-Knight hook a foe with the scythe.',
    note: 'Every Quest shot uses the game’s 32-bit filter. The DGTL intro plays in its original form. The staged fights and close-ups run at normal speed. Only the weather and sunset speed up on the bridge. Turn on sound for the crown breaking, the Quest Title Theme and the new ability sounds.'
  },
  {
    id: 'weapon-tips', date: '2026-12-30', version: '2.61.1', category: 'Weapons', title: 'At the tip of the scythe', seconds: 3, audio: false,
    description: 'A blade or hammer that reaches past its usual attack arc can now hit the foe it touches. Watch the Necro-Knight catch a bone knight with the very end of the scythe.',
    note: 'Staged encounter at half speed. Silent clip.'
  },
  {
    id: 'handmade-props', date: '2026-12-30', version: '2.61.0', category: 'World', title: 'A closer look inside Andar', seconds: 6, audio: false,
    description: 'Mirra’s shelves hold glass bottles and bundles of herbs. Look for turned furniture in the cottages and open books in the lighthouse. Chests, carts, camp supplies and street signs have new models across the island.',
    note: 'In-game camera tour of the shop, a cottage and the lighthouse. Normal speed, silent clip.'
  },
  {
    id: 'ability-impact', date: '2026-12-30', version: '2.61.0', category: 'Combat', title: 'A sound and shape for every ability', seconds: 5, audio: true,
    description: 'Each of the 35 abilities has its own visual effect, cast sound and impact sound. Watch the Warrior’s roar ripple outward, the Paladin’s strike raise golden pillars and the Mage’s meteor leave burning ground.',
    note: 'Three staged encounters at normal speed. Turn on sound for the cast and hit cues, synced to the game events.'
  },
  {
    id: 'clear-swings', date: '2026-12-30', version: '2.61.0', category: 'Weapons', title: 'More room for each swing', seconds: 4, audio: false,
    description: 'Hands shift along long handles to keep them clear of armor. Paired blades pass in front of each other, and the shield arm makes room for the knee during a roll.',
    note: 'Staged encounter with dual runeblades. Normal speed, silent clip.'
  },
  {
    id: 'necro-cuts', date: '2026-12-30', version: '2.61.0', category: 'Combat', title: 'Five ways to swing a scythe', seconds: 4, audio: false,
    description: 'The Necro-Knight chains hooks and sweeping cuts with the scythe. Dual runeblades have five attacks of their own. Hit timing stays the same.',
    note: 'Staged encounter with a scythe. Normal speed, silent clip.'
  },
  {
    id: 'ranger-draw', date: '2026-12-30', version: '2.61.0', category: 'Combat', title: 'From the bowstring to the dash', seconds: 4, audio: false,
    description: 'The Ranger draws, releases and returns to guard in one motion. Watch the bow follow the hand into the dash after the last shot.',
    note: 'Staged encounter at normal speed. Silent clip.'
  },
  {
    id: 'rogue-cuts', date: '2026-12-30', version: '2.61.0', category: 'Combat', title: 'Six dagger attacks', seconds: 4, audio: false,
    description: 'The Rogue switches the leading hand across six basic attacks. Each cut sets up the next without changing your attack speed.',
    note: 'Staged encounter with paired daggers. Normal speed, silent clip.'
  },
  {
    id: 'smooth-refresh', date: '2026-12-29', version: '2.60.1', category: 'World', title: 'Smoother motion at 144 Hz', seconds: 3, audio: false,
    description: 'On Mac displays such as 144 Hz, the 60 FPS setting could get stuck at 48 FPS. Quest now times movement separately from the display refresh while keeping VSync on.',
    note: 'Gameplay captured in a 4K window on a 144 Hz display, on High. Normal speed, silent clip.'
  },
  {
    id: 'hdr-output', date: '2026-12-29', version: '2.60.0', category: 'World', title: 'Lightning in HDR', seconds: 3, audio: false,
    description: 'On a supported display, choose Auto under Settings → Sound & video → HDR output. Lightning and fire can shine above normal white while text and controls stay at their usual brightness.',
    note: 'Storm gameplay captured in HDR at 4K on High. Converted to SDR for this gallery. Normal speed, silent clip.'
  },
  {
    id: 'rain-cadence', date: '2026-12-29', version: '2.60.0', category: 'World', title: 'A steadier run in the rain', seconds: 3, audio: false,
    description: 'At 60 FPS on Mac, Quest now waits in shorter steps between frames. That keeps the camera and falling rain moving more evenly, with the full weather effects still on.',
    note: 'Gameplay captured at 4K on High. Normal speed, silent clip.'
  },
  {
    id: 'combat-pacing', date: '2026-12-29', version: '2.59.10', category: 'Combat', title: 'A smoother first hit', seconds: 3, audio: false,
    description: 'Quest prepares the damage and health numbers before combat so the first blow can land without a pause to draw new digits. Rain and footwork also take less processing.',
    note: 'Staged fight with three bandits in a thunderstorm. Captured at 4K on High. Normal speed, silent clip.'
  },
  {
    id: 'patrol-frames', date: '2026-12-29', version: '2.59.9', category: 'Combat', title: 'Smoother fights near patrols', seconds: 3, audio: false,
    description: 'Distant patrols keep moving and watching for you. The game saves time during fights by pausing their skeletal animation while they are far outside the camera view.',
    note: 'Staged fight with three bandits in a thunderstorm. A second patrol is active off screen. Captured at 4K on High. Normal speed, silent clip.'
  },
  {
    id: 'steady-4k', date: '2026-12-29', version: '2.59.8', category: 'Combat', title: 'Smoother loot drops', seconds: 3, audio: false,
    description: 'The game prepares loot effects before the first fight and reuses equipment models when they drop. The game also checks weapon clearance earlier, so the first slope after a gear change is smoother.',
    note: 'Staged encounter with two bandits in the Crown Acres. Captured at 4K on High. Normal speed, silent clip.'
  },
  {
    id: 'first-warning', date: '2026-12-29', version: '2.59.7', category: 'Combat', title: 'A smoother first strike', seconds: 3, audio: false,
    description: 'The first attack warning appears more smoothly. The minimap also updates in the background as you travel or return to town after a defeat.',
    note: 'Staged encounter with a bandit in the Crown Acres. Normal speed, silent clip.'
  },
  {
    id: 'fast-frames', date: '2026-12-29', version: '2.59.6', category: 'World', title: 'Smoother travel and combat', seconds: 6, audio: false,
    description: 'Run through dense grass, pass through crowded towns and fight in heavy rain with fewer hitches. High keeps its full grass density and shadows.',
    note: 'Staged run across a meadow in the Crown Acres during a thunderstorm. Normal speed, silent clip. Includes a lightning flash.'
  },
  {
    id: 'smooth-rain', date: '2026-12-29', version: '2.59.5', category: 'World', title: 'A smoother run through rain', seconds: 6, audio: false,
    description: 'Rain and thunderstorms run more smoothly. Gusts still sweep the rain across the road, and each footstep sends ripples through the puddles.',
    note: 'Staged run in the Crown Acres during a thunderstorm. Normal speed, silent clip. Includes a lightning flash.'
  },
  {
    id: 'north-gem', date: '2026-12-29', version: '2.59.4', category: 'Interface', title: 'One red gem marks north', seconds: 6, aspect: '4 / 5', audio: false,
    description: 'A single red gem sits above N on the compass. It stays put as you turn, and both sides of the rim are clear.',
    note: 'Staged close-up in the Crown Acres. The hero turns once while the day and night cycle runs at 150× speed. Silent clip.'
  },
  {
    id: 'partly-cloudy', date: '2026-12-29', version: '2.59.3', category: 'Interface', title: 'Partly Cloudy by day and night', seconds: 8, aspect: '1 / 1', audio: false,
    description: 'Look for the sun or a crescent moon behind a cloud. Partly Cloudy can last a whole dry spell or appear as the sky shifts between Fair and Cloudy.',
    note: 'Two staged close-ups in the Crown Acres. The daytime weather clock runs at 4× speed. At 0:06 the view switches to a partly cloudy night at normal speed. Silent clip.'
  },
  {
    id: 'clear-minimap', date: '2026-12-29', version: '2.59.2', category: 'Interface', title: 'Minimap without the sundial', seconds: 6, aspect: '1 / 1', audio: false,
    description: 'The sun and moon no longer travel around the minimap. Both red gems stay in view, and the map still darkens at night.',
    note: 'Staged close-up in the Crown Acres with the clock at 150× speed. At sunset, “The dead walk” appears beneath the weather. Silent clip.'
  },
  {
    id: 'cloudy-status', date: '2026-12-29', version: '2.59.1', category: 'Interface', title: 'Cloudy on the compass', seconds: 6, aspect: '1 / 1', audio: false,
    description: 'Two overlapping clouds and the word “Cloudy” now appear beneath the compass when the sky turns overcast in the Crown Acres, Old Hollow or Eyr.',
    note: 'Staged close-up in the Crown Acres. The weather clock runs at 4× speed. Watch Fair change to Cloudy at 0:03. Silent clip.'
  },
  {
    id: 'random-weather', date: '2026-12-29', version: '2.59.0', category: 'World', title: 'Weather that changes on its own', seconds: 15, audio: false,
    description: 'The weather no longer repeats on a loop. Clouds bring rain, storms grow out of it and fog gathers as it clears. A spell can linger or end early, and your save keeps its own sky.',
    note: 'Staged from one spot in the Crown Acres, with a sky from the random weather. The weather clock runs at 20× speed. Rain and wind move at normal speed. Silent clip.'
  },
  {
    id: 'cottage-dust', date: '2026-12-29', version: '2.58.5', category: 'World', title: 'Sun through a broken roof', seconds: 6, audio: false,
    description: 'Sunlight slants through holes in the cottage roof, catching dust above the floorboards. The angle depends on when you enter. The beams and dust disappear at night and in fog, rain or thunderstorms.',
    note: 'Three staged visits to the same abandoned cottage in the morning, at noon and in the afternoon. Normal speed. Silent clip.'
  },
  {
    id: 'pain-voices', date: '2026-12-29', version: '2.58.4', category: 'Audio', title: 'Hear the third hit land', seconds: 13, audio: true,
    description: 'Bandits, wolves and bone knights cry out on every third hit and as they fall. Wolves have a deeper final growl. A brief red flash shows who took damage, with a softer tint for poison, fire and bleeding.',
    note: 'Staged fight with a bandit, a wolf and a bone knight. Extra hero health, no critical hits and loot hidden. Normal speed with game audio.'
  },
  {
    id: 'mage-forms', date: '2026-12-29', version: '2.58.3', category: 'Combat', title: 'New ways to cast a spell', seconds: 6, audio: false,
    description: 'The Mage can sweep the staff across the body, raise it overhead or thrust it forward. Staff and wand each have five new basic attacks and a distinct gesture for each of the six abilities.',
    note: 'Staged staff attacks against a target held at range. Normal speed. Silent clip.'
  },
  {
    id: 'mage-stance', date: '2026-12-29', version: '2.58.3', category: 'Movement', title: 'The Mage stands taller', seconds: 4, audio: false,
    description: 'The Mage holds the staff steady and stands straighter between spells. The front of the coat hangs closer to the legs and opens up for sideways and backward steps.',
    note: 'Staged camera move around a Mage on guard. Normal speed. Silent clip.'
  },
  {
    id: 'paladin-forms', date: '2026-12-29', version: '2.58.3', category: 'Combat', title: 'Paladin hammer swings and slams', seconds: 6, audio: false,
    description: 'The Paladin mixes sweeping blows with high swings that finish at the ground. The war hammer and two-handed sword each have five new basic attacks and their own moves for all six abilities.',
    note: 'Staged hammer attacks against a practice target. Normal speed. Silent clip.'
  },
  {
    id: 'warrior-forms', date: '2026-12-29', version: '2.58.3', category: 'Combat', title: 'Warrior strikes flow into finishers', seconds: 5, audio: false,
    description: 'A Warrior can follow a cut from the side where the last swing ended and finish a three-hit chain with a different blow. Swords and axes share 15 new basic attacks and 10 ability poses. Hit timing and damage stay the same.',
    note: 'Staged sword and shield attacks against a practice target. Normal speed. Silent clip.'
  },
  {
    id: 'stride-draw', date: '2026-12-29', version: '2.58.2', category: 'Weapons', title: 'Draw a weapon mid-stride', seconds: 5, audio: false,
    description: 'The Warrior keeps the free arm clear while drawing a sword. The Ranger reaches for the bow more smoothly. Draws, swings and returns to guard now account for where each foot is in the stride.',
    note: 'Staged running draws and returns with a sword and a bow. Normal speed. Silent clip.'
  },
  {
    id: 'steady-ground', date: '2026-12-29', version: '2.58.2', category: 'World', title: 'Ground loads ahead of you', seconds: 5, audio: false,
    description: 'The terrain around you loads before you set off. Grass fills in as you travel, patrols gather out of sight and guards spend less time adjusting their footing off camera. The title flyover also prepares the next view early.',
    note: 'Staged run across a terrain boundary in the Crown Acres. Normal speed. Silent clip.'
  },
  {
    id: 'angled-sunlight', date: '2026-12-29', version: '2.58.1', category: 'World', title: 'Sunlight angles into the room', seconds: 6, audio: false,
    description: 'Even at noon, the light through the windows falls diagonally across the room. Dust follows the beams as the sun moves. Fog, rain and thunderstorms still block the sunlight.',
    note: 'Staged in the same cottage in the morning, at noon and in the afternoon. Normal speed. Silent clip.'
  },
  {
    id: 'rolling-fog', date: '2026-12-29', version: '2.58.0', category: 'World', title: 'Fog rolls across the Crown Acres', seconds: 5, audio: false,
    description: 'Banks of mist follow the ground and drift with the wind. Sunlight and nearby village lamps cast shadows through the fog, which thins around your character.',
    note: 'Staged at a farmhouse as rain gives way to fog. The weather clock runs at 2.5× speed. Movement is at normal speed. Silent clip.'
  },
  {
    id: 'sun-dust', date: '2026-12-29', version: '2.58.0', category: 'World', title: 'Sunlight through the windows', seconds: 6, audio: false,
    description: 'Watch dust drift through a shaft of light as the sun changes position. Only windows facing the sun catch the light. The beams and dust disappear at night and in fog, rain and thunderstorms.',
    note: 'Staged in the same cottage in the morning, at noon and in the rain. Normal speed. Silent clip.'
  },
  {
    id: 'puddle-footfalls', date: '2026-12-29', version: '2.58.0', category: 'Audio', title: 'A splash under each boot', seconds: 5, audio: true,
    description: 'Walk from grass across a puddle and listen for the change underfoot. Four different splashes sound where your boot lands. Turn Effects down to zero and you can still see the rings.',
    note: 'Staged walk after rain. Footsteps isolated and raised together for the preview. Normal speed.'
  },
  {
    id: 'eaves', date: '2026-12-29', version: '2.58.0', category: 'World', title: 'Rain spills from the eaves', seconds: 4, audio: false,
    description: 'Water runs along the gutters of village houses and inns. Watch it spill from the corners and bend with the wind.',
    note: 'Staged beside a farmhouse during a shower. Normal speed. Silent clip.'
  },
  {
    id: 'wet-boots', date: '2026-12-29', version: '2.58.0', category: 'World', title: 'Wet sleeves and boot prints', seconds: 6, audio: false,
    description: 'Clothing darkens and catches the light in the rain. Step inside and drops fall from your sleeves while your boots leave a fading trail across the floor.',
    note: 'Staged walk from the rain into a cottage. Normal speed. Silent clip.'
  },
  {
    id: 'teal-light', date: '2026-12-29', version: '2.57.0', category: 'World', title: 'Light that follows the sun and moon', seconds: 8, audio: false,
    description: 'Shade turns a deep blue-teal and nights are darker. In clear weather, soft bands of light cross the ground in line with the shadows. They turn with the sun or moon and take its color.',
    note: 'Staged run along one path in the Crown Acres, in the morning, at low sun and by moonlight. The hour changes between shots. Normal speed. Silent clip.'
  },
  {
    id: 'field-packs', date: '2026-12-26', version: '2.56.9', category: 'World', title: 'Room between enemy packs', seconds: 5, audio: false,
    description: 'Wilderness packs start at three enemies and grow to twelve at level 50. Even the closest members of neighboring packs spawn at least 30 m apart.',
    note: 'Staged in the same clearing with level limits widened for comparison. Level 3 wolves, then level 50 wolves. Silent, one-fifth speed.'
  },
  {
    id: 'pad-icons', date: '2026-12-26', version: '2.56.8', category: 'Interface', title: 'Buttons that match your controller', seconds: 6, audio: false,
    description: 'Xbox prompts use green A, red B, blue X and yellow Y. PlayStation shows colored symbols. Switch 2 uses its own letter layout in the same neutral style as keyboard keys.',
    note: 'Staged HUD close-up with simulated Xbox, PlayStation and Switch 2 inputs, in order. Skill 1 is remapped to show all four buttons. Silent clip.'
  },
  {
    id: 'long-arrow', date: '2026-12-26', version: '2.56.7', category: 'Weapons', title: 'Follow the arrow', seconds: 4, audio: false,
    description: 'Longer, thicker arrows leave a few pale streaks that fade behind the feathers. The bowstring is 10% thicker, too.',
    note: 'Staged Ranger shot at one-fifth speed. Silent clip.'
  },
  {
    id: 'court-camera', date: '2026-12-25', version: '2.56.6', category: 'World', title: 'A steady view at the memorial', seconds: 5, audio: false,
    description: 'The camera keeps your chosen zoom as you climb the steps and approach Prince Thelm.',
    note: 'Staged approach in rain at normal speed. Silent clip.'
  },
  {
    id: 'court-rain', date: '2026-12-25', version: '2.56.6', category: 'World', title: 'Rain on the marble', seconds: 5, audio: false,
    description: 'Rain gathers in shallow pools across the memorial court. Watch the reflections ripple as drops hit the marble.',
    note: 'Staged rain after the paving has had time to soak. Normal speed. Silent clip.'
  },
  {
    id: 'exile-book', date: '2026-12-25', version: '2.56.6', category: 'World', title: 'The watchman’s book', seconds: 5, audio: false,
    description: 'Look for The Tenth Year of Exile inside the watchman’s house in Thelm. Your journal keeps the entry if you read it on Eclipse Island.',
    note: 'Staged reading in the house at normal speed. Silent clip.'
  },
  {
    id: 'thelm-tribute', date: '2026-12-25', version: '2.56.6', category: 'World', title: 'In memory of our Prince Regent', seconds: 5, audio: false,
    description: 'Read the dedication at Prince Regent Thelm Tabosh’s feet on Eclipse Island.',
    note: 'Staged reading at the memorial at normal speed. Silent clip.'
  },
  {
    id: 'click-to-lock', date: '2026-12-25', version: '2.56.5', category: 'Combat', title: 'Right-click an enemy to lock on', seconds: 5, audio: false,
    description: 'Right-click a foe to lock on. Right-click another to switch targets or the same one again to unlock. Press V or right-click open ground to roll.',
    note: 'Staged encounter in the Crown Acres at normal speed with input labels. Watch the red ring move between two wolves. Silent clip.'
  },
  {
    id: 'shift-roll', date: '2026-12-25', version: '2.56.4', category: 'Movement', title: 'Shift to sprint, V or right-click to roll', seconds: 5, audio: true,
    description: 'Tap Shift while moving to sprint. Tap it again or stop moving to return to a jog. Roll with V or the right mouse button. To lock on, point at an enemy and hold R.',
    note: 'Staged run in the Crown Acres at normal speed with input labels. The first roll uses V while sprinting. The second uses right-click while jogging. Music off.'
  },
  {
    id: 'firm-stride', date: '2026-12-25', version: '2.56.3', category: 'Movement', title: 'Firmer strides and a sprint key', seconds: 6, audio: true,
    description: 'Walking, jogging and sprinting look steadier for every class. Knees and elbows bend at an even pace and the arms swing from the shoulder. The normal jog is 5% slower. On keyboard and mouse, tap R while moving to sprint. Sprinting is as fast as before.',
    note: 'Staged run in the Crown Acres at normal speed. A walk, a jog, then a tap of R to sprint. Music off and Effects at full to hear the footsteps.'
  },
  {
    id: 'clean-bars', date: '2026-12-25', version: '2.56.2', category: 'Interface', title: 'Clearer enemy health bars', seconds: 5, audio: false,
    description: 'Enemy health bars still move up to make room in close fights. The thin dark line that hung below a raised bar and crossed nearby characters is gone.',
    note: 'Staged fight against two wolves in the Crown Acres at normal speed. Silent clip.'
  },
  {
    id: 'lighter-rain', date: '2026-12-25', version: '2.56.1', category: 'World', title: 'Lighter rain across Andar', seconds: 8, audio: true,
    description: 'Showers and thunderstorms now have 10% fewer raindrops. You can see more of the path ahead while the wind still drives the rain sideways and puddles fill underfoot.',
    note: 'Staged walk in the Crown Acres at normal speed. Regular rain for four seconds, then a thunderstorm with one lightning flash. Music off.'
  },
  {
    id: 'river-current', date: '2026-12-25', version: '2.56.0', category: 'World', title: 'Follow the current', seconds: 8, audio: true,
    description: 'Watch the foam split around the bridge piers and trail downstream. Each river and stream follows its own bends, running faster through narrows and slowing along the banks.',
    note: 'Staged view from a stone bridge at normal speed. Music off.'
  },
  {
    id: 'wading-boots', date: '2026-12-25', version: '2.56.0', category: 'Audio', title: 'Boots in the shallows', seconds: 8, audio: true,
    description: 'Each step flicks up spray and leaves rings that drift downstream. Listen for four different swishes that get louder as you pick up speed or wade deeper. Adjust footsteps with Effects and the river with Ambience.',
    note: 'Staged crossing at Truceford at normal speed. Music off and Ambience lowered to hear the footsteps.'
  },
  {
    id: 'marsh-lilies', date: '2026-12-25', version: '2.56.0', category: 'World', title: 'Water lilies in Old Hollow', seconds: 8, audio: true,
    description: 'Look for pink blooms in the quiet pools of Old Hollow. Wade past a cluster and the leaves part, tip and bob back into place behind you.',
    note: 'Staged walk through a marsh pool at normal speed. Music off.'
  },
  {
    id: 'quest-trailer', date: '2026-12-25', version: '2.55.0', category: 'World', title: 'Quest · Gameplay trailer', seconds: 122, audio: true, mediaRevision: 42,
    description: 'Kit vanished before dawn. His boots are still under the bed. Follow the trail to Thelm, dodge through a wolf pack at dusk and call down meteors in the Frostlands at night.',
    note: 'In the vision of Graymore’s throne, listen for the crown shattering and the soldiers stepping forward together. The Quest Title Theme begins with “The realm calls to you” and continues through the final shot. Watch daylight turn to a thunderstorm on the bridge, then see all six classes swap gear in stride. The runs and fights are staged at normal speed with the gameplay camera.'
  },
  {
    id: 'andar-rivers', date: '2026-12-25', version: '2.55.0', category: 'World', title: 'Seven rivers across Andar', seconds: 9, audio: true,
    description: 'Follow a river from the hills to the sea. Seven bridges and three shallow fords carry the roads across the water. Open the map to trace the rivers, lakes and falls.',
    note: 'Staged crossing at normal speed. The camera follows the hero over a stone bridge. Music off.'
  },
  {
    id: 'hollow-swamp', date: '2026-12-25', version: '2.55.0', category: 'World', title: 'Wading through the Hollow', seconds: 8, audio: true,
    description: 'Reeds and drowned trees break up the dark pools of the Hollow. You can wade through most of the marsh or follow the dry roads around it. Listen for bubbles under the surface.',
    note: 'Staged walk in a shallow pool at normal speed. Music off.'
  },
  {
    id: 'andar-falls', date: '2026-12-25', version: '2.55.0', category: 'World', title: 'A 29-metre drop to the sea', seconds: 8, audio: true,
    description: 'Four waterfalls break up the rivers of Andar. On the coast, the tallest tumbles over a cliff into the surf. You can hear the roar from the path above.',
    note: 'Staged offshore camera pass at normal speed. The sound comes from the hero’s position on the cliff. Music off.'
  },
  {
    id: 'living-water', date: '2026-12-25', version: '2.55.0', category: 'World', title: 'Ripples at Truceford', seconds: 8, audio: true,
    description: 'Walk into a ford and watch your wake drift downstream. Roll through the shallows for a bigger splash. Ripples bounce off the banks and settle once you climb out.',
    note: 'Staged crossing and roll at normal speed. Music off.'
  },
  {
    id: 'andar-hills', date: '2026-12-25', version: '2.55.0', category: 'World', title: 'Higher ground in the Frostlands', seconds: 8, audio: true,
    description: 'Snowy ridges rise to 124 metres in the Frostlands. Roads follow gentler slopes through the valleys, and the coast now curves around coves and rocky headlands.',
    note: 'Staged camera pass over a Frostlands summit at normal speed. Music off.'
  },
  {
    id: 'water-sounds', date: '2026-12-25', version: '2.55.0', category: 'Audio', title: 'Waves on the sand', seconds: 9, audio: true,
    description: 'Each wave breaks in time with the surf. Listen for a softer wash on sand and a sharper crash on rock. Ambience controls the water around you. Effects controls your splash when you roll.',
    note: 'Staged beach view at normal speed with Ambience raised and music off.'
  },
  {
    id: 'frost-music', date: '2026-12-25', version: '2.54.0', category: 'Audio', title: 'The bells of Ninth Lamp', seconds: 12, audio: true,
    description: 'Listen for the bell on every ninth beat as you enter Ninth Lamp. The Frostlands also have new themes for day, night, battle and the King’s Cairn. A chase keeps its battle music across a border.',
    note: 'Staged approach at normal speed with music only. The city theme begins four seconds into the walk.'
  },
  {
    id: 'arrival-pacing', date: '2026-12-25', version: '2.53.3', category: 'Interface', title: 'More time to read place names', seconds: 10, audio: true,
    description: 'Place names ease into view and stay fully visible for 3.75 seconds, giving you an extra second and a half to read them. The first notes of the local theme still cue the title.',
    note: 'Staged walk toward the Votive lighthouse on the Eyr coast at normal speed. The camera follows the hero. Music only.'
  },
  {
    id: 'mage-bolts', date: '2026-12-25', version: '2.53.2', category: 'Combat', title: 'Mage bolts fly straight', seconds: 6, audio: false,
    description: 'Staff orbs and wand sparks now fly straight from the tip of your weapon without dipping and bouncing up. The Mage’s basic A attack deals 15% less damage. Active spells keep their full power.',
    note: 'Staged uphill shots at half speed in the Crown Acres. With 100 Arcana, the staff and wand each hit the bandit for 85.'
  },
  {
    id: 'radiance-volume', date: '2026-12-25', version: '2.53.2', category: 'Audio', title: 'A quieter Radiance on level up', seconds: 8, audio: true,
    description: 'The Radiance chime plays 10% quieter when you gain a level. The notes still land in time with the golden stars.',
    note: 'Two staged level gains at normal speed with Effects at 65%. Turn on sound to hear the previous volume first. The quieter version starts four seconds in.'
  },
  {
    id: 'place-titles', date: '2026-12-25', version: '2.53.1', category: 'Interface', title: 'A name for each arrival', seconds: 10, audio: true,
    description: 'As you reach a new place, its name drops into view in the same lettering as the Quest title screen. At the lighthouses, listen for the first notes of the local theme as the name appears.',
    note: 'Staged approach on the Eyr coast at normal speed with a tracking camera. Music only.'
  },
  {
    id: 'town-rounds', date: '2026-12-25', version: '2.53.0', category: 'World', title: 'On patrol in Graymore', seconds: 12, audio: false,
    description: 'Moss and Tern now walk the lanes between the well, shops and cottages. Stop any of the 21 guards and paladins for a chat. Each has different stories to tell when you come back. City wells no longer offer rest.',
    note: 'Staged at normal speed by the well. Guard Moss stops twice to talk. The last line stays on screen for reading.'
  },
  {
    id: 'eyr-beacon', date: '2026-12-25', version: '2.52.0', category: 'World', title: 'The cliff road to Eyr Beacon', seconds: 9, audio: false,
    description: 'The road from Thelm narrows to a footpath at the lighthouse door. High above the cliff, an iron brazier burns on the stone battlements. Look for the oak hatch beside the fire.',
    note: 'Staged approach at normal speed. A closer view of the roof starts four seconds in, followed by the view from the road during play.'
  },
  {
    id: 'keepers-room', date: '2026-12-25', version: '2.52.0', category: 'World', title: 'Inside the keeper’s room', seconds: 9, audio: false,
    description: 'Step inside a lighthouse to rest by the brazier and collect two books for your journal. The ladder is broken. A note by the charts tells you where the missing rungs went.',
    note: 'Staged visit at normal speed. The open book reveals the story of the ladder.'
  },
  {
    id: 'quest-title-theme', date: '2026-12-25', version: '2.51.1', category: 'Audio', title: 'Quest Title Theme', seconds: 8, audio: true,
    description: 'The first piece you hear as the camera glides over Graymore now has a name, Quest Title Theme. The music and the order of the three title tracks are unchanged.',
    note: 'The opening title-screen pan at normal speed with the music isolated.'
  },
  {
    id: 'eyr-music', date: '2026-12-25', version: '2.51.0', category: 'Audio', title: 'Music along the Eyr coast', seconds: 12, audio: true,
    description: 'Four new themes follow you along Eyr’s coast. The daytime melody slows at dusk, a sea jig takes over in battle, and the lighthouses have a tune of their own. Music now blends more evenly as you travel between regions.',
    note: 'Staged run at normal speed with only the in-game music audible. Listen for the lighthouse theme as the tower comes closer, about four seconds in.'
  },
  {
    id: 'menu-cues', date: '2026-12-25', version: '2.51.0', category: 'Audio', title: 'Five sounds for navigating menus', seconds: 10, audio: true,
    description: 'Moving the highlight, choosing an item, opening a page and going back each have a distinct sound. A fifth cue tells you when a choice is unavailable. The Sound effects setting controls all five.',
    note: 'Staged menu navigation at normal speed with menu sounds isolated at 65% Effects. Listen for the refusal when the hero tries to spend a skill point, then the sound of backing out.'
  },
  {
    id: 'crown-music', date: '2026-12-25', version: '2.50.0', category: 'Audio', title: 'From the fields to battle', seconds: 16, audio: true,
    description: 'The Crown Acres melody slows at night and gives way to battle music when an enemy spots you. Graymore Keep, Traveler’s Inn and Thelm Harbor each have their own theme. The opening melody returns on Eclipse Island.',
    note: 'Staged fight at normal speed with only the in-game music audible. Listen for the switch at 0:02. After the bandit falls, the battle theme holds for four seconds before the field melody fades back in.'
  },
  {
    id: 'sprint-stride', date: '2026-12-25', version: '2.49.2', category: 'Movement', title: 'A stronger sprint', seconds: 9, audio: false,
    description: 'Your hero leans forward, lifts each knee higher and drives the arms faster at a sprint. Belted daggers swing clear of the coat, and two-handed weapons stay ahead of the knees. Speed and stamina are unchanged.',
    note: 'Staged runs at normal speed in the Crown Acres. Watch the Rogue accelerate, the Warrior draw a sword mid-sprint and the Necro-Knight run with a scythe.'
  },
  {
    id: 'gold-chime', date: '2026-12-25', version: '2.49.2', category: 'Audio', title: 'A softer, higher gold chime', seconds: 8, audio: true,
    description: 'Collecting gold sounds 20% quieter and one semitone higher. The chest, shop and gold counter keep their original sound levels.',
    note: 'Staged comparison at normal speed. Listen for the coins after the chest opens, first in 2.49.1 and then in 2.49.2. Both use 65% Effects volume.'
  },
  {
    id: 'forehand-first', date: '2026-12-25', version: '2.49.1', category: 'Combat', title: 'Forehand first, quicker backhand', seconds: 6, audio: false,
    description: 'The one-handed sword opens with a descending forehand that winds up 25% faster. Tap again or hold Attack for a rising backhand. At base speed it starts 0.68 seconds after the forehand, down from 0.85.',
    note: 'Staged sword practice in the Crown Acres. Watch the pair at normal speed, then at half speed from above.'
  },
  {
    id: 'pixel-filter', date: '2026-12-25', version: '2.49.0', category: 'Interface', title: 'Play Quest in 16-bit', seconds: 11, audio: false,
    description: 'A new Pixel filter option in Settings redraws Quest with 64 colors for a 16-bit console look. The world, story scenes, portraits and cursor all change together, and your choice is saved. 32-bit is still the default.',
    note: 'Staged encounters and loot at normal speed. The clip starts in the default 32-bit filter, switches to 16-bit in Settings, then stays in 16-bit for the village, a fight and the bonfires at night.'
  },
  {
    id: 'lifelike-people', date: '2026-12-25', version: '2.48.0', category: 'World', title: 'New faces across Andar', seconds: 12, audio: false,
    description: 'Heroes, townsfolk, guards and bandits have new faces, hair and body shapes. Watch their eyes follow a glance and their shoulders and wrists move as they reach for a weapon. Your saved appearance and gear carry over.',
    note: 'Staged gameplay at normal speed. A Warrior and a Ranger in the Crown Acres, then Mara and Henry by the fields. The Warrior puts away his sword, runs and draws it again.'
  },
  {
    id: 'night-bones', date: '2026-12-25', version: '2.48.0', category: 'World', title: 'Skeletons after dark', seconds: 6, audio: false,
    description: 'Look for the new skull, ribs and spine as a skeleton pulls itself out of the soil. The fingers on its free hand brace against the ground before it lifts its sword.',
    note: 'Staged nighttime encounter at normal speed. The camera follows a skeleton from the roadside into its first two swings.'
  },
  {
    id: 'enemy-pursuit', date: '2026-12-25', version: '2.48.0', category: 'Combat', title: 'Faster pursuit and shorter rests', seconds: 8, audio: false,
    description: 'Enemies move 10% faster and rest less between strikes. Their attack warnings last as long as before. When you run, melee fighters can chase at 9 metres per second and wolves at 10.5. Only wolves and frost wolves flee below 5% health.',
    note: 'Two staged chases at normal speed. Each pursuer drops to 4% health near the end. The bandit finishes the attack and the wolf turns away. Town guards can still send any enemy running.'
  },
  {
    id: 'classic-colors', date: '2026-12-25', version: '2.47.3', category: 'Interface', title: 'The original Quest colors return', seconds: 8, audio: false,
    description: 'The familiar dark panels, cream lettering, gold trim and red buttons are back. The HUD and inventory use their original colors again, and the Menu appearance option is gone.',
    note: 'Staged gameplay at normal speed. Pause in the Crown Acres, open Settings, then check the character sheet and backpack. The GIF starts on the pause menu.'
  },
  {
    id: 'menu-colors', date: '2026-12-25', version: '2.47.2', category: 'Interface', title: 'Light and dark menus', seconds: 10, audio: false,
    description: 'Choose System, Light or Dark under Settings → Accessibility → Menu appearance. High contrast sharpens text and borders in both palettes. A diamond marks your selection, and the marks on each item show its rarity.',
    note: 'Staged gameplay at normal speed. Compare Wren’s character sheet and backpack before and after switching from light parchment to dark menus with High contrast. The GIF starts on the character sheet.'
  },
  {
    id: 'soft-thunder', date: '2026-12-25', version: '2.47.1', category: 'Audio', title: 'The original thunder roll', seconds: 10, audio: true,
    description: 'The original seven-second rumble is back in storms and the prologue. The added crack is gone. Lightning still flashes before the thunder reaches you.',
    note: 'Staged storm at Graymore at normal speed. Listen after the flash for the full roll at 65% Effects, with music and ambience muted.'
  },
  {
    id: 'shop-buyback', date: '2026-12-24', version: '2.47.0', category: 'Interface', title: 'Sell and buy back gear', seconds: 10, audio: false,
    description: 'At a shop, press A or Cross to sell the highlighted item. Switch to Buyback with a shoulder button to get it back for exactly what you received. Your hero’s sold gear stays available at every shop, even after reloading. Salvage is permanent.',
    note: 'Staged shop visit at normal speed. Watch a +2 axe sell for 91 gold at Bram’s smithy, then return to the backpack for the same 91 gold.'
  },
  {
    id: 'frame-modes', date: '2026-12-24', version: '2.46.1', category: 'Interface', title: '30 and 24 FPS modes', seconds: 10, audio: false,
    description: 'Open Settings → Sound & video and choose 30 FPS or 24 FPS under Frame rate. The change takes effect immediately. Select the active lower rate again to return to 60 FPS. Back or Resume saves your choice.',
    note: 'Staged comparison at normal speed. Watch the same run at 30 FPS and 24 FPS, then see the 60 FPS default restored. The GIF shows the settings only.'
  },
  {
    id: 'hill-paths', date: '2026-12-24', version: '2.46.0', category: 'World', title: 'A clear run down the hill', seconds: 8, audio: false,
    description: 'Run down the grassy bank to the cottage near Graymore and back up again. Smoother slopes also open up paths around yards, village edges and snowy roads across Andar. Sea cliffs still stop you at the edge.',
    note: 'Staged route in the Crown Acres at normal speed. The first run shows where the old slope stopped the hero. At 0:03 the same run continues down to the cottage and back up the hill.'
  },
  {
    id: 'active-target', date: '2026-12-24', version: '2.45.8', category: 'Combat', title: 'Red ring only on your target', seconds: 6, audio: false,
    description: 'Nearby enemies stay unmarked until you point at them, touch them, aim with the stick or lock on. The red ring disappears as soon as you stop targeting them.',
    note: 'Staged encounter at normal speed. The pointer moves from the Bandit to the Ranger. Lock-on keeps the ring on the Ranger until the right mouse button is released.'
  },
  {
    id: 'treasure-volume', date: '2026-12-24', version: '2.45.7', category: 'Audio', title: 'Quieter chests and gold pickups', seconds: 8, audio: true,
    description: 'Gold pickups and chest openings are 15% quieter. That includes the jingle for each rarity and the little pops as loot springs out. The coin counter ticks at the same volume as before.',
    note: 'Staged comparison at normal speed with Effects at 65%. Listen to the same chest and ten-gold pickup twice. The new mix starts at 0:04. Music, ambience and counter ticks are off for both takes.'
  },
  {
    id: 'rolling-thunder', date: '2026-12-24', version: '2.45.6', category: 'Audio', title: 'Lightning and rolling thunder', seconds: 10, audio: true,
    description: 'Watch the stone and banners at Graymore light up, then listen for a deeper crack that rolls into a low rumble. Lightning now reaches watchtower views and the two storm scenes in the prologue. Turn Motion off to keep the sound without the flash.',
    note: 'Staged storm at normal speed with one lightning flash. The full seven-second roll plays at 65% Effects with music and ambience muted.'
  },
  {
    id: 'resume-hero', date: '2026-12-24', version: '2.45.5', category: 'Interface', title: 'Choose your hero in Resume Game', seconds: 6, audio: false,
    description: 'Select Resume Game to see your saved heroes. Choose a portrait to continue with that hero, or go back without loading a save. New Character still takes you straight to class selection.',
    note: 'Staged saves at normal speed. The controller moves down to Rowan in slot 3, then resumes the game in Graymore.'
  },
  {
    id: 'graymore-arch', date: '2026-12-24', version: '2.45.4', category: 'World', title: 'Steady stonework at Graymore’s gate', seconds: 6, audio: false,
    description: 'The stones inside Graymore’s outer arch no longer flicker as you walk past the red banners. The road through the gate stays the same width.',
    note: 'Two staged walks at normal speed. Watch the stonework above the left banner up close, then see the whole arch from the road at 0:03.'
  },
  {
    id: 'sun-bearings', date: '2026-12-24', version: '2.45.3', category: 'World', title: 'Sunrise in the east, sunset in the west', seconds: 10, audio: false,
    description: 'Face east from a watchtower to see the sun rise. Turn west at dusk to watch it slip below the horizon. Morning shadows stretch west, and evening shadows stretch east.',
    note: 'Staged time-lapse from one Oathplain watchtower at 15× speed. The compass points east over the keep at dawn, then west over the trees at 0:05.'
  },
  {
    id: 'island-stone', date: '2026-12-24', version: '2.45.2', category: 'World', title: 'Sharper cliffs and safer footing', seconds: 10, audio: false,
    description: 'Across all six regions and Eclipse Island, grass now breaks sharply into layers of weathered stone. Walk, roll or dash toward a cliff and your character stops on solid ground. The outer map boundary also blocks movement.',
    note: 'Staged views at normal speed. Compare the cliffs beside the Eclipse stairs at 0:02, then visit two mainland coasts. At 0:07, watch a roll stop at the island’s edge and the player step back.'
  },
  {
    id: 'cliff-gardens', date: '2026-12-24', version: '2.45.1', category: 'World', title: 'Cliff gardens of Thelm', seconds: 10, audio: false,
    description: 'Thelm’s coastal bushes now grow in pockets of soil and moss along the cliff face. Broken layers of stone run down to the harbor, where the tide darkens the rocks.',
    note: 'Staged harbor views at normal speed. Compare the east cliff at 0:02 and the west cliff at 0:06. The final view follows the rocks at the waterline.'
  },
  {
    id: 'fieldstone', date: '2026-12-24', version: '2.45.0', category: 'World', title: 'Weathered rock and deeper grass shadows', seconds: 10, audio: false,
    description: 'Boulders have chipped edges, mineral flecks and cracks that run across their faces. Moss and snow settle on the ledges. Darker roots and patches of exposed soil break up the grass.',
    note: 'Staged comparison at normal speed. The meadow changes at 0:02 and the bare rocks at 0:06. At 0:08, follow the seams over the sea arch.'
  },
  {
    id: 'isle-survey', date: '2026-12-24', version: '2.44.5', category: 'World', title: 'From the ferry to Thelm’s memorial', seconds: 11, audio: false,
    description: 'The gold edging and marble meet cleanly at the pier ends and quay corners. Both boats have smooth rails, and the stonework and flowers stay steady as you circle Thelm’s statue and the bell.',
    note: 'Four staged walks at normal speed with the HUD hidden.'
  },
  {
    id: 'round-bell', date: '2026-12-24', version: '2.44.4', category: 'World', title: 'The ivy on Eclipse Island’s bell arch', seconds: 16, audio: false,
    description: 'The same round arch frames the bell from the ritual to the memorial. Ivy trails down both pillars, with a longer vine on the left. The bell hangs higher in the court and its chain reaches just above the altar.',
    note: 'All six opening scenes are shown for two seconds each. The final four seconds show a staged camera move around the in-game bell at normal speed with the HUD hidden.'
  },
  {
    id: 'isle-walls', date: '2026-12-24', version: '2.44.3', category: 'World', title: 'Marble walls on Eclipse Island', seconds: 7, audio: false,
    description: 'The pale marble below the blue trim stays visible as you climb the stairs and cross the garden terrace. The dark foundation no longer flashes through the wall beside the flower beds.',
    note: 'Staged walk at normal speed with the HUD hidden. The camera follows the outside of the stair wall.'
  },
  {
    id: 'thelm-horizon', date: '2026-12-24', version: '2.44.2', category: 'World', title: 'The view toward Thelm', seconds: 6, audio: false,
    description: 'In both moonlit views of Eclipse Island, the burning harbour lies across the water to the right of the ritual. The city still bears its old name, Port Ivory.',
    note: 'Eclipse Island and The Host from the opening, shown for three seconds each. Each scene lasts ten seconds in the game.'
  },
  {
    id: 'thelm-plaque', date: '2026-12-24', version: '2.44.1', category: 'World', title: 'Thelm’s dedication', seconds: 9, audio: false,
    description: 'Candles flank the plaque at the foot of Thelm’s statue. Tap the bronze tablet or press F nearby to read the new dedication beneath the ship’s emblem.',
    note: 'Staged approach at normal speed. The inscription can be read again without changing quest progress.'
  },
  {
    id: 'isle-marble', date: '2026-12-24', version: '2.44.1', category: 'World', title: 'Steady marble underfoot', seconds: 12, audio: false,
    description: 'The gold and ivory stars stay in place as you cross Eclipse Island. The joints between the marble tiles are sealed, and the blue and gold trim now meets each step cleanly along all five flights.',
    note: 'Staged walks at normal speed with the HUD hidden. Watch the trim while climbing from the quay and descending from the memorial.'
  },
  {
    id: 'eclipse-landing', date: '2026-12-24', version: '2.44.0', category: 'World', title: 'From the ferry to Thelm’s memorial', seconds: 13, audio: false,
    description: 'Four paladins greet the ferry at the new Eclipse Island dock. Climb five flights of marble steps past a garden terrace to see Prince Regent Thelm raise his hand toward the harbour. The cracked bell stands behind him, across the court.',
    note: 'Staged visit at normal speed with the HUD hidden. Three stretches of the climb lead into a close-up of the statue and bell.'
  },
  {
    id: 'moonlit-bell', date: '2026-12-24', version: '2.43.4', category: 'World', title: 'The altar bell in the moonlight', seconds: 6, audio: false,
    description: 'A single ivy-covered arch holds the unbroken bell above the grass on Eclipse Island. The bell overlooks the ritual and the fight that follows.',
    note: 'Eclipse Island and The Host from the opening, shown for three seconds each. Both illustrations run for ten seconds in the game.'
  },
  {
    id: 'eclipse-grass', date: '2026-12-24', version: '2.43.3', category: 'World', title: 'Eclipse Island before the memorial', seconds: 12, audio: false,
    description: 'Wild grass grows at the edge of the bluff. Ehad and Thelm face each other on worn flagstones beneath the altar bell, with only the sea and a rocky headland beyond.',
    note: 'Four scenes from the opening, shown for three seconds each. The full story holds each illustration for ten seconds.'
  },
  {
    id: 'thelm-neck', date: '2026-12-23', version: '2.43.2', category: 'World', title: 'Thelm’s profile', seconds: 7, audio: false,
    description: 'Prince Regent Thelm’s head sits closer to his shoulders. The carved neck tapers below his jaw, and the blue and gold trim of his cloak follows his collarbones.',
    note: 'Staged visit at normal speed with the HUD hidden. Two close views show the neck and collar before the camera returns to the usual gameplay angle.'
  },
  {
    id: 'regent-sculpt', date: '2026-12-23', version: '2.43.1', category: 'World', title: 'Thelm reaches for the last boat', seconds: 7, audio: false,
    description: 'Prince Regent Thelm leans over a bent knee and looks down toward the next passenger. The marble figure has a slimmer crown, smaller boots and a more natural reach. It still stands 25 metres tall.',
    note: 'Staged visit at normal speed with the HUD hidden. See the whole figure from the side, the open circlet up close, then the court from the usual gameplay angle.'
  },
  {
    id: 'marble-vigil', date: '2026-12-23', version: '2.43.0', category: 'World', title: 'Six fires for Prince Regent Thelm', seconds: 12, audio: false,
    description: 'Six bonfires light the open marble court on Eclipse Island. Read the plaque at Thelm’s feet to hear from the children of the last boat. Find Ehad’s prayer beneath the cracked gold bell and the exile’s account in the floor east of the statue.',
    note: 'Staged walk at normal speed with the HUD hidden until the plaque opens at 0:06. Both writings from the old cottages still count toward your journal.'
  },
  {
    id: 'thelm-memorial', date: '2026-12-23', version: '2.42.0', category: 'World', title: 'Prince Regent Thelm’s memorial', seconds: 7, audio: false,
    description: 'On Eclipse Island, a 25-metre marble statue shows Prince Regent Thelm reaching out to the last boat. The cracked gold bell hangs beside him. Four paladins of the Order of Ehad keep watch, and the island is free of enemies day and night.',
    note: 'Staged visit at normal speed with the HUD hidden. Look for the crown and cloak from The Last Boat at 0:03 and the split in the bell at 0:05. Ring the smaller bell to sail home.'
  },
  {
    id: 'layered-leaves', date: '2026-12-23', version: '2.41.1', category: 'World', title: 'Smaller leaves in layered treetops', seconds: 6, audio: false,
    description: 'Broadleaf trees have twice as many leaves, each about half as long. The leaves alternate along short twigs, with sunlit tips overlapping the darker branches below.',
    note: 'Staged grove at normal speed. The same oak appears before the change and again at 0:02. At 0:04, look for the new layers in the autumn trees.'
  },
  {
    id: 'quiet-cottages', date: '2026-12-23', version: '2.41.0', category: 'World', title: 'Abandoned cottages replace farmsteads', seconds: 5, audio: false,
    description: 'Look for broken roof tiles and ivy where wilderness farmsteads once stood. Step inside to search for treasure or a regional book. Your atlas keeps the same pins, and any rewards you left behind are now indoors.',
    note: 'Staged visit to a hillside cottage in the Crown Acres at normal speed. This cottage has a chest and a copy of Windfalls. Other cottages may be empty.'
  },
  {
    id: 'skill-preview', date: '2026-12-23', version: '2.40.0', category: 'Interface', title: 'Preview skills before you learn them', seconds: 10, audio: false,
    description: 'Watch all 35 active skills and ultimates in the skill tree, even while locked. On a controller, highlight a skill or item and press A once to learn or equip it. Press X for more options.',
    note: 'Staged Mage session at normal speed with simulated controller input. Frost Nova moves to slot 2, followed by previews of Glacial Spike and Blizzard against wolves. Turn Motion off for stills.'
  },
  {
    id: 'resume-red', date: '2026-12-23', version: '2.39.8', category: 'Interface', title: 'One red for menu buttons', seconds: 8, audio: false,
    description: 'Save and return to title, New Character and other red buttons now match Resume. Selected tabs share the same red, with a brighter edge when you hover.',
    note: 'Staged menu tour at normal speed. Compare the buttons on Pause, Settings, the world map and the title menu.'
  },
  {
    id: 'softer-radiance', date: '2026-12-23', version: '2.39.7', category: 'Audio', title: 'A softer level-up chime', seconds: 8, audio: true,
    description: 'Radiance plays 12% quieter when you gain a level. The twinkles still land with the golden stars.',
    note: 'Staged level gains at normal speed with music and ambience muted. Hear the old level first and the quieter chime at 0:04.'
  },
  {
    id: 'storm-crack', date: '2026-12-23', version: '2.39.7', category: 'Audio', title: 'A sharper crack of thunder', seconds: 12, audio: true,
    description: 'Listen after the flash for a burst of electrical snaps at the start of the boom. The crackle fades into the low roll of thunder.',
    note: 'Staged storm at normal speed with two lightning flashes. The first three seconds preview the old sound. The second strike plays the full new roll. Music and rain audio are muted.'
  },
  {
    id: 'chirps-80', date: '2026-12-23', version: '2.39.6', category: 'Audio', title: 'Softer voices and narration', seconds: 8, audio: true,
    description: 'Chirps during conversations, narration and the settings preview are another 20% quieter. Your volume settings and text speed stay the same.',
    note: 'Staged farmhouse conversation at normal speed. Henry speaks at the previous volume first. The quieter version starts at 0:04. Music and ambience are muted.'
  },
  {
    id: 'field-markers', date: '2026-12-23', version: '2.39.5', category: 'Combat', title: 'Read a wolf’s bite and leap', seconds: 6, audio: false,
    description: 'The red ring follows your target and the gold ring marks where you clicked. Watch the bite arc or the landing circle turn teal for a perfect dodge. Dashed lines show where a leap or shot is headed.',
    note: 'Staged wolf encounters at half speed. The first shows a bite and the second shows a pounce.'
  },
  {
    id: 'grass-steps', date: '2026-12-23', version: '2.39.5', category: 'Audio', title: 'Footsteps in the tall grass', seconds: 6, audio: true,
    description: 'Listen for the rustle under your footsteps, then for the bandit catching up. Enemy steps match yours up close and fade with distance. The Effects slider controls steps, rolls and rustling. Music and ambience play a little more quietly.',
    note: 'Staged pursuit at normal speed. Tap play for sound. Music and ambience are muted here so you can hear each step.'
  },
  {
    id: 'fluid-stride', date: '2026-12-23', version: '2.39.4', category: 'Movement', title: 'A taller, smoother stride', seconds: 6, audio: false,
    description: 'Watch the knees bend as a walk turns into a run. Your hero pushes off farther behind the hips, keeps the elbows close and settles back into balance on stopping.',
    note: 'Staged gameplay at normal speed. A close side view follows a Warrior and a Rogue on the same path.'
  },
  {
    id: 'swinging-blades', date: '2026-12-23', version: '2.39.4', category: 'Weapons', title: 'Paired blades swing with your stride', seconds: 6, audio: false,
    description: 'Run with daggers or runeblades drawn and both hands swing past your hips, blades low and pointing ahead. Stop and both blades come back up to guard.',
    note: 'Staged gameplay at normal speed. The Rogue runs first, followed by the Necro-Knight.'
  },
  {
    id: 'steady-hafts', date: '2026-12-23', version: '2.39.4', category: 'Weapons', title: 'Smoother axe and hammer draws', seconds: 6, audio: false,
    description: 'Your hands turn with the haft as a heavy weapon comes off your back. Tap attack during the draw and your leading hand follows the grip into the first swing.',
    note: 'Staged gameplay at normal speed. The Warrior draws and stows an axe. The Paladin attacks partway through a hammer draw.'
  },
  {
    id: 'sword-forearms', date: '2026-12-23', version: '2.39.4', category: 'Combat', title: 'Sword cuts from the shoulder', seconds: 4, audio: false,
    description: 'The shoulder and forearm share the turn through a one-handed cut. Watch the sword hand as the blade crosses the body and returns to guard.',
    note: 'Staged practice swings at normal speed with a one-handed sword and shield.'
  },
  {
    id: 'idle-life', date: '2026-12-23', version: '2.39.4', category: 'Movement', title: 'A moment to catch your breath', seconds: 8, audio: false,
    description: 'Pause on the trail and your hero glances around, shifts weight and relaxes. Each class has its own mix of small gestures, from rolling a shoulder to flexing a hand.',
    note: 'Staged gameplay at normal speed. A close view of a Mage at rest with Motion turned up.'
  },
  {
    id: 'friendly-wave', date: '2026-12-23', version: '2.39.4', category: 'World', title: 'Townsfolk wave hello', seconds: 4, audio: false,
    description: 'Walk up to a villager and they raise an open hand overhead, wave and lower it again. They wait until you leave and return before waving again.',
    note: 'Staged gameplay at normal speed. A Warrior approaches Orren by the village well.'
  },
  {
    id: 'star-shimmer', date: '2026-12-23', version: '2.39.3', category: 'World', title: 'A few stars twinkle', seconds: 8, audio: false,
    description: 'Look between the watchtower rafters to see a few stars brighten and fade at different times. Their reflections shimmer in still puddles, too. The Motion setting controls the effect.',
    note: 'Staged gameplay at normal speed in the Crown Acres. The lookout view cuts to a close view of a roadside puddle.'
  },
  {
    id: 'star-variety', date: '2026-12-23', version: '2.39.2', category: 'World', title: 'A quieter night sky', seconds: 8, audio: false,
    description: 'Fewer stars fill the night sky. A few bright points stand out among the faint ones, both from a watchtower and in puddles after rain.',
    note: 'Staged gameplay at normal speed in the Crown Acres. The lookout view cuts to a closer view of a roadside puddle.'
  },
  {
    id: 'puddle-stars', date: '2026-12-23', version: '2.39.1', category: 'World', title: 'Starlight in puddles', seconds: 6, audio: false,
    description: 'On clear nights, stars shine in puddles left by the rain. Passing clouds hide them, and each footstep sends ripples through the reflection.',
    note: 'Staged gameplay at normal speed with a closer camera on a road in the Crown Acres.'
  },
  {
    id: 'field-guide', date: '2026-12-23', version: '2.39.0', category: 'Interface', title: 'Watch a move, then try it', seconds: 12, audio: false,
    description: 'Open How to play from the main or pause menu. Nine lessons show how to aim, dodge, learn skills and follow a quest. Pause any example, watch at half speed or switch classes to compare all six heroes.',
    note: 'Three staged examples at normal speed from the gameplay camera. Watch the third hit, the blue dodge cue and the Warrior’s Bull Rush.'
  },
  {
    id: 'guard-facing', date: '2026-12-23', version: '2.38.7', category: 'World', title: 'Guards keep watch as you pass', seconds: 6, audio: false,
    description: 'Sentries keep facing out from their posts when you walk past. Patrols still step aside, but they no longer turn to follow you. You can still talk to sentries, and the watch still responds to enemies.',
    note: 'Two staged walks at normal speed, past a Graymore Keep sentry and a patrol on the harbour steps in Thelm.'
  },
  {
    id: 'hollow-bones', date: '2026-12-23', version: '2.38.6', category: 'Audio', title: 'A hollow bone rattle', seconds: 9, audio: true,
    description: 'Listen for a low, hollow knock as a skeleton pulls itself out of the dirt. Its joints clack as it walks, then tumble into a soft rattle at sunrise. The 15% volume cut stays in place.',
    note: 'Two staged encounters at normal speed. The clock advances to sunrise in the second. Music, ambience and the gold jingle are muted for this preview.'
  },
  {
    id: 'level-linger', date: '2026-12-23', version: '2.38.5', category: 'Interface', title: 'More time to read Level Up', seconds: 6, audio: true,
    description: 'The Level Up title and skill point message stay bright for one extra second, then fade out together over 1.5 seconds.',
    note: 'Staged level gain at normal speed. A final point of XP takes the hero from level 9 to 10.'
  },
  {
    id: 'quiet-bones', date: '2026-12-23', version: '2.38.4', category: 'Audio', title: 'Quieter skeletons', seconds: 9, audio: true,
    description: 'Skeletons sound 15% quieter from the first scrape of a hand through the dirt to the last rattle of bones at sunrise. Footsteps on the ground and weapon impacts keep their usual volume.',
    note: 'Two staged encounters at normal speed. The clock advances to sunrise in the second encounter. Music and ambience are off so you can hear the effects.'
  },
  {
    id: 'darker-night', date: '2026-12-23', version: '2.38.3', category: 'World', title: 'Darker nights', seconds: 6, audio: false,
    description: 'Outdoor nights are 10% darker, including the view from a watchtower. The change fades in after sunset and lifts by sunrise. Menus and the compass keep their brightness.',
    note: 'Staged comparison at normal speed. The first three seconds show 2.38.2, followed by the same road at midnight in 2.38.3.'
  },
  {
    id: 'lookout-stars', date: '2026-12-23', version: '2.38.2', category: 'World', title: 'Stars over the Crown Acres', seconds: 8, audio: false,
    description: 'Climb a watchtower after dark and look between the rafters. Stars shine through breaks in the clouds and hold their places as you turn.',
    note: 'Staged lookout view. A sunset time-lapse cuts to a clear night at normal speed.'
  },
  {
    id: 'sun-path', date: '2026-12-23', version: '2.38.2', category: 'World', title: 'From sunrise to moonset', seconds: 10, audio: false,
    description: 'The sun and moon rise in the east and set in the west. Follow them across the compass as shadows move the other way. A pink-orange sunset fades into cool moonlight.',
    note: 'Staged time-lapse on the Oathplain. One full 30-minute cycle passes in ten seconds.'
  },
  {
    id: 'mud-tracks', date: '2026-12-23', version: '2.38.1', category: 'Movement', title: 'Muddy footprints', seconds: 6, audio: false,
    description: 'Mud clings to boots and paws. The next four steps leave brown prints that break up as you go. Stepping in a puddle rinses the mud away and leaves wet tracks.',
    note: 'Staged gameplay at normal speed with a closer camera. Watch the first steps onto the road in the Haunted Hollow.'
  },
  {
    id: 'grassland-hills', date: '2026-12-23', version: '2.38.0', category: 'World', title: 'Hills and valleys in the Crown Acres', seconds: 8, audio: false,
    description: 'Follow the dirt roads down into grassy valleys and back up over rounded hilltops. The ground levels out around towns, cottages and watchtowers.',
    note: 'Staged gameplay at normal speed. An overhead view follows the descent, then the camera moves behind the hero for the climb.'
  },
  {
    id: 'menu-atlas', date: '2026-12-23', version: '2.37.5', category: 'Interface', title: 'Roomier menus and a new map of Andar', seconds: 8, audio: false,
    description: 'The main and pause menus now fit their buttons and controls to your text size. On the map, look for blue-roofed towns, purple ruins and the gold quest diamond among the peaks and forests of Andar.',
    note: 'Staged gameplay at normal speed with text at 130%. The map zooms in twice, then returns to the full island.'
  },
  {
    id: 'wet-tracks', date: '2026-12-23', version: '2.37.4', category: 'Movement', title: 'Wet footprints and smaller boots', seconds: 8, audio: false,
    description: 'Boots leave crisp impressions in snow, grainy edges in sand and faint scuffs on hard floors. After a puddle, the next four steps leave progressively less water. Female characters leave a smaller version of the same tread.',
    note: 'Staged gameplay at normal speed with a closer camera. Compare the male tracks on the left with the female tracks on the right, then watch the difference between dry dirt and the road after a splash.'
  },
  {
    id: 'stride-trails', date: '2026-12-22', version: '2.37.3', category: 'Movement', title: 'Lighter footprints and paw prints', seconds: 8, audio: false,
    description: 'Lighter prints follow each boot as it plants, from a walk to a full run. NPCs and enemies leave their own fading trails. Look for the four toes in each wolf print.',
    note: 'Staged gameplay at normal speed with a closer camera. At 0:04 a guard, a bandit and a wolf cross the snow.'
  },
  {
    id: 'leaf-shape', date: '2026-12-22', version: '2.37.2', category: 'World', title: 'Sharper leaves in the treetops', seconds: 6, audio: false,
    description: 'Sunlight catches the folds of individual leaves. Openings between branches break up the crowns, and darker pine needles reach past the snow. Look for the same pointed leaves on flowering sweetbriar.',
    note: 'Staged gameplay at normal speed. The first two seconds show the previous trees. The same run repeats with the new leaves, followed by autumn colors.'
  },
  {
    id: 'boot-trail', date: '2026-12-22', version: '2.37.1', category: 'Movement', title: 'Fading footprints', seconds: 6, audio: false,
    description: 'Your boots leave a light trail that fades over the next five steps. Grass springs back as the prints disappear, and puddles still ripple underfoot.',
    note: 'Staged gameplay at normal speed. Watch the older prints fade along the dirt road and the last few disappear when the hero stops.'
  },
  {
    id: 'cloud-drift', date: '2026-12-22', version: '2.37.0', category: 'World', title: 'Cloud shadows and storm skies', seconds: 10, audio: false,
    description: 'Watch shadows sweep across the grass and white clouds drift through roadside puddles. Wind stretches the clouds into wisps. As rain sets in, they gather into broad banks that turn deep blue-gray in a thunderstorm.',
    note: 'Staged gameplay. The road after rain plays at normal speed. At 0:05 the view switches to a watchtower, where the weather clock runs at 3× speed.'
  },
  {
    id: 'gold-cover', date: '2026-12-22', version: '2.36.12', category: 'Interface', title: 'Gold outlines behind solid cover', seconds: 4, audio: false,
    description: 'Walk through tall grass or behind a friendly guard without flashing gold. When a tree or rock blocks your view, the outline still traces the hidden part of your hero.',
    note: 'Staged gameplay at normal speed. Watch the hero pass behind the grass, the guard and then the tree.'
  },
  {
    id: 'soft-chirps', date: '2026-12-22', version: '2.36.11', category: 'Audio', title: 'Quieter dialogue chirps', seconds: 8, audio: true,
    description: 'Chirps during conversations, narration and the settings preview are 15% quieter. Your volume settings and text speed stay the same.',
    note: 'Staged farmhouse conversation at normal speed. Henry speaks at the previous volume first. The quieter version starts at 0:04. Music and ambience are muted.'
  },
  {
    id: 'stone-steps', date: '2026-12-22', version: '2.36.10', category: 'Audio', title: 'Footsteps on the road to Graymore Hall', seconds: 4, audio: true,
    description: 'Listen for the tap of boots on the cobbles as you climb to the Great Hall. Stone, wood, snow and other dry surfaces now come through as clearly as grass and dirt. Puddles and shallow water keep their familiar splash.',
    note: 'Staged gameplay at normal speed. Music and ambience are off so you can hear the steps at the default Effects volume.'
  },
  {
    id: 'sword-alternate', date: '2026-12-22', version: '2.36.9', category: 'Combat', title: 'Backhand, then forehand', seconds: 4, audio: false,
    description: 'Tap attack twice to open with a backhand and follow with a forehand. The second tap can come early or after the first cut settles. Hold attack to keep alternating. Drawing the sword or rolling starts a fresh pair.',
    note: 'Staged gameplay at normal speed. Two quick taps from the front, then a held attack from the side.'
  },
  {
    id: 'sword-wrist', date: '2026-12-22', version: '2.36.9', category: 'Weapons', title: 'A smoother turn of the wrist', seconds: 4, audio: false,
    description: 'The forearm turns into each cut while the wrist bends and releases. Watch the blade follow the knuckles through the rising backhand and the descending forehand.',
    note: 'Staged gameplay at half speed. A closer view of the sword hand.'
  },
  {
    id: 'sword-backhand', date: '2026-12-22', version: '2.36.8', category: 'Weapons', title: 'Backhand first', seconds: 4, audio: false,
    description: 'The one-handed sword starts low across the body and sweeps up and out. Hold attack for a descending forehand. Start a fresh attack after recovery to open with the backhand again.',
    note: 'Staged gameplay. A draw and cut at normal speed, then a fresh opening cut from the front at half speed.'
  },
  {
    id: 'hero-momentum', date: '2026-12-22', version: '2.36.8', category: 'Movement', title: 'A quicker first step and a softer stop', seconds: 4, audio: false,
    description: 'Your stride lengthens as you pick up speed. Watch the Rogue lean forward, brake, then push off in the opposite direction. Dodges still start on the first press.',
    note: 'Staged gameplay at half speed.'
  },
  {
    id: 'armed-strides', date: '2026-12-22', version: '2.36.8', category: 'Movement', title: 'Running with a heavy weapon', seconds: 4, audio: false,
    description: 'Each class carries its weight differently at a run. The Paladin shifts onto one foot at rest, then carries the hammer with both hands as its head dips behind each stride.',
    note: 'Staged gameplay at normal speed.'
  },
  {
    id: 'melee-weight', date: '2026-12-22', version: '2.36.8', category: 'Combat', title: 'Step into the swing', seconds: 4, audio: false,
    description: 'A standing melee attack steps forward when there is room. The hips turn before the weapon comes through. If you attack on the run, you slow into the hit and regain speed on the follow-through.',
    note: 'Staged gameplay at half speed. Two hammer swings on open ground.'
  },
  {
    id: 'swing-release', date: '2026-12-22', version: '2.36.8', category: 'Combat', title: 'Caught mid-swing', seconds: 4, audio: false,
    description: 'A stun interrupts the attack as the guard buckles, lowers the sword and sways. Rolling out of your own swing also carries the arm movement into the dodge.',
    note: 'Staged encounter at half speed. The guard on the right is stunned during the windup.'
  },
  {
    id: 'enemy-momentum', date: '2026-12-22', version: '2.36.8', category: 'Movement', title: 'Closing the distance', seconds: 4, audio: false,
    description: 'Enemies build speed as they approach, slow into turns and plant their feet to attack. Off duty, wandering enemies pause between short walks.',
    note: 'Staged encounter at half speed. The camera follows the approaching guard.'
  },
  {
    id: 'soul-scaling', date: '2026-12-22', version: '2.36.8', category: 'Combat', title: 'A steadier bonus from souls', seconds: 4, audio: false,
    description: 'Each soul gives the Necro-Knight 1% more Attack and Arcana, up to 12%. With starter gear and all twelve souls, this level 0 hero takes three hits to defeat a level 1 guard.',
    note: 'Staged encounter at normal speed. Stationary target with critical hits disabled.'
  },
  {
    id: 'enemy-health', date: '2026-12-22', version: '2.36.8', category: 'Combat', title: 'Enemies have 15% more health', seconds: 4, audio: false,
    description: 'Ordinary enemies and elites have 15% more health. Watch this level 1 guard survive the third hit from a level 0 Warrior and fall to the fourth.',
    note: 'Staged encounter at normal speed. Starter sword, stationary target and no critical hits.'
  },
  {
    id: 'wolf-gait', date: '2026-12-22', version: '2.36.7', category: 'Movement', title: 'A firmer wolf stride', seconds: 7.5, audio: false,
    description: 'Wolves walk, trot and lope as their speed changes. Their front legs brace as each paw lands, then fold as it lifts. Watch the hind legs push off and trail behind in the leap.',
    note: 'Staged encounter at normal speed, then a half-speed replay. The hero moves out of the landing zone.'
  },
  {
    id: 'steady-trees', date: '2026-12-22', version: '2.36.6', category: 'World', title: 'Smoother movement past trees', seconds: 3, audio: false,
    description: 'Tree trunks and crowns now move across the screen in step with the ground as you run. Branches still sway in the wind.',
    note: 'Staged gameplay at normal speed. A run through the Crown Acres in fog, with a turn back through the same grove.'
  },
  {
    id: 'torch-alarm', date: '2026-12-22', version: '2.36.5', category: 'Weapons', title: 'From torch to sword and shield', seconds: 4, audio: false,
    description: 'When a guard answers an alarm, the torch goes out before the shield comes up. The sword now clears the guard’s gauntlet even with Motion off.',
    note: 'Staged gameplay at normal speed. A guard at Travelers Inn responds to a bandit with Motion on, then with Motion off.'
  },
  {
    id: 'tree-sway', date: '2026-12-22', version: '2.36.4', category: 'World', title: 'Trees in a high wind', seconds: 5, audio: false,
    description: 'Watch a gust cross the grass and reach the trees. Trunks bend gently, and the outer branches dip and spring back. The Motion slider adjusts the sway.',
    note: 'Staged gameplay at normal speed. A steady view of the Oathplain during high winds.'
  },
  {
    id: 'torch-height', date: '2026-12-22', version: '2.36.3', category: 'World', title: 'Torches at dusk', seconds: 4, audio: false,
    description: 'Town guards and ruin scouts now hold their torches high from the moment they light them. The flame stays above the shoulder as they walk.',
    note: 'Staged gameplay at normal speed. A guard lights a torch on patrol at Travelers Inn with Original proportions.'
  },
  {
    id: 'shield-spacing', date: '2026-12-22', version: '2.36.2', category: 'Weapons', title: 'A closer fit for shields', seconds: 6, audio: false,
    description: 'Graymore guards now carry their lion shields snugly over their swords on patrol. When you or a guard raise a shield, the leather strap wraps around the forearm and stays against the shield as you move.',
    note: 'Staged gameplay at normal speed. A guard patrols Graymore Keep, then a Warrior sets off across the Crown Acres.'
  },
  {
    id: 'bone-rattle', date: '2026-12-22', version: '2.36.1', category: 'Audio', title: 'A rattle in the dark', seconds: 9, audio: true,
    description: 'Listen for bones scraping through soil and loose joints rattling with each step and sword swing. A defeated skeleton clatters apart. At sunrise, the rattle fades to a dry hiss as the bones turn to dust.',
    note: 'Two staged encounters in the Crown Acres with sound effects only. The clock advances to sunrise in the second encounter.'
  },
  {
    id: 'night-skeletons', date: '2026-12-22', version: '2.36.0', category: 'Combat', title: 'Skeletons rise after sunset', seconds: 7, audio: false,
    description: 'Watch for a bony hand breaking through the soil. At night, skeletons pull themselves out of the ground and close in with plain one-handed swords. At sunrise, they crumble into dust.',
    note: 'Staged encounter in the Crown Acres. The crawl and sword swing play at full speed. The clock advances to sunrise during the fight.'
  },
  {
    id: 'lore-books', date: '2026-12-22', version: '2.35.0', category: 'World', title: 'Two sides of the same story', seconds: 40, audio: false,
    description: 'Some abandoned cottages and watchtowers hold books tied with red ribbon. Each region has a pair. Read either one for a clue to the other, then revisit both in Collected writings.',
    note: 'Staged at full speed in the Crown Acres. Read Windfalls in a cottage and The Orchard Watch in a nearby guardroom.'
  },
  {
    id: 'wolf-flight', date: '2026-12-22', version: '2.34.3', category: 'Combat', title: 'Wounded wolves break into a run', seconds: 7, audio: false,
    description: 'A wolf knocked below 5% health during a pounce now turns and runs without freezing in mid-leap. Watch its paws grip the road as it pushes off.',
    note: 'Staged encounter in the Crown Acres at full speed, followed by a half-speed close-up.'
  },
  {
    id: 'tree-heights', date: '2026-12-22', version: '2.34.2', category: 'World', title: 'A mix of tree heights', seconds: 9, audio: false,
    description: 'Shorter trees now grow alongside taller neighbors in all six regions, even when their trunks are the same width. Look for two low crowns flanking the tall tree on the Oathplain.',
    note: 'Staged runs at full speed through the Oathplain, the Crown Acres and the Saffron Vale. The trees grow in their usual spots.'
  },
  {
    id: 'quiver-fit', date: '2026-12-22', version: '2.34.1', category: 'Weapons', title: 'A snug fit for the Ranger’s quiver', seconds: 6, audio: false,
    description: 'A leather strap holds the quiver to the Ranger’s shoulder. It rests against the stowed bow and settles against the coat when the Ranger draws.',
    note: 'Staged at full speed. Watch the starter longbow come free, then follow the armored Ranger on the run.'
  },
  {
    id: 'watch-deck', date: '2026-12-22', version: '2.34.0', category: 'World', title: 'Climb abandoned watchtowers', seconds: 15, audio: false,
    description: 'Abandoned watchtowers stand at least 400 metres apart. Climb past the cold brazier and look out over the land. Turn with the movement keys, a stick or a drag. Each cobwebbed guardroom has a 40% chance of a chest, rolled once per save.',
    note: 'Staged at full speed near the Salt Croft with a chest present. The view follows the coast before the climb back down.'
  },
  {
    id: 'graymore-rise', date: '2026-12-22', version: '2.33.0', category: 'World', title: 'A gentler climb to Graymore Keep', seconds: 11, audio: false,
    description: 'Beyond the stone arch, the road now climbs over 80 meters instead of 26. Follow the lion banners to Elder Alden at the gate. The keep still stands 20.8 meters above the square.',
    note: 'Staged at full speed. A wide view of the hill leads into the run up to the Great Hall.'
  },
  {
    id: 'watchtowers', date: '2026-12-22', version: '2.32.0', category: 'World', title: 'Watchtowers and guardrooms', seconds: 11, audio: false,
    description: 'Look for the red pennant above a wider stone tower and a timber lookout. The arched door and windows sit back in the masonry. Inside, cross the compass rose between the chart table and the stairs to rest by the brazier.',
    note: 'Staged visits at full speed in the Crown Acres and the Frostlands.'
  },
  {
    id: 'back-contact', date: '2026-12-22', version: '2.31.5', category: 'Weapons', title: 'Sheathed weapons rest against armor', seconds: 10, audio: false,
    description: 'The blade or shaft now rests against your back as you stand and run. The Ranger tucks the bow under the quiver, and the Necro-Knight stacks the two runeblades together.',
    note: 'Staged near Graymore at full speed. Compare the one-handed sword, war hammer, scythe, longbow and greatsword from the side. The previous fit is on the left and the new fit is on the right.'
  },
  {
    id: 'ivy-cottages', date: '2026-12-22', version: '2.31.4', category: 'World', title: 'Forgotten paths to abandoned cottages', seconds: 10,
    description: 'Follow a trail of broken paving stones through the briars. Ivy climbs the walls of every abandoned cottage, and daylight falls through holes in the roof. Look for the same signs at Ashen Hold, the Hollow Seal and both cottages on Eclipse Island.',
    note: 'Staged visits at full speed on Eclipse Island, in the Crown Acres and at Ashen Hold.'
  },
  {
    id: 'sheathed-fit', date: '2026-12-22', version: '2.31.3', category: 'Weapons', title: 'Weapons sit closer to the back', seconds: 10, audio: true,
    description: 'Sheathed weapons follow the shape of your armor as you stand and run. The Warrior also reaches for a one-handed sword with a smoother swing of the elbow.',
    note: 'Staged near Graymore at full speed. The camera follows a sword, war hammer, staff, bow and paired runeblades from the side and behind. Press play for sound.'
  },
  {
    id: 'roll-gear', date: '2026-12-22', version: '2.31.3', category: 'Movement', title: 'A steadier roll in heavy gear', seconds: 9, audio: true,
    description: 'Bulky helmets and wide weapons clear the ground more gradually as you roll over your shoulder. Dodge distance and timing stay the same.',
    note: 'Staged on the roads near Graymore at full speed. Warrior, Paladin, Mage, Rogue, Ranger and Necro-Knight each roll once. Press play for sound.'
  },
  {
    id: 'fluid-roll', date: '2026-12-22', version: '2.31.2', category: 'Movement', title: 'A smoother roll', seconds: 7, audio: true,
    description: 'Tuck over one shoulder, land on bent knees and step straight back into a run. The roll still covers eight metres and gives you the same dodge window.',
    note: 'Staged on the roads near Graymore. The Warrior, Rogue and Necro-Knight roll at full speed. The last Rogue roll plays at half speed. Press play for sound.'
  },
  {
    id: 'spellcraft', date: '2026-12-22', version: '2.31.1', category: 'Combat', title: 'Fire, frost and thunder', seconds: 16, audio: true,
    description: 'Watch the ground light up before Meteor lands, ice split into six points and lightning jump between foes. All six classes have new casting flourishes and distinct sounds for release and impact.',
    note: 'Staged encounters at full speed · Ten casts and attacks across all six classes. Press play for sound. Music and ambience muted.'
  },
  {
    id: 'crown-acres', date: '2026-12-22', version: '2.31.0', category: 'World', title: 'Chapter I · The Missing', seconds: 26, audio: true,
    description: 'Follow Geoff’s lead across the Crown Acres. Examine the frozen road, meet a shepherd’s daughter at Seven Graves and trace a broken seal to the Regent’s Eye.',
    note: 'Staged encounters at full speed · Travel omitted. The tower patrol has already been cleared for the duel.'
  },
  {
    id: 'inn-window', date: '2026-12-22', version: '2.30.0', category: 'World', title: 'The inn window', seconds: 26, audio: true,
    description: 'Orren sends you west of Graymore to the Traveler’s Inn. Speak to Geoff behind the counter about the robed figures he saw the night Kit disappeared.',
    note: 'Staged conversations at full speed · Travel between Graymore and the inn is omitted. Largest text size.'
  },
  {
    id: 'chirp-sync', date: '2026-12-22', version: '2.29.6', category: 'Audio', title: 'Chirps follow the text', seconds: 13, audio: true,
    description: 'Dialogue chirps follow newly revealed letters and numbers, pause between phrases and stop when you skip. Henry waits for the screen to brighten after the handoff. Instant text stays silent.',
    note: 'Staged farmhouse conversation at full speed · Press play to hear Henry at Classic, Fast and Faster, one line each. Music and ambience muted for clarity.'
  },
  {
    id: 'text-fit', date: '2026-12-22', version: '2.29.5', category: 'Interface', title: 'Room for every label', seconds: 12,
    description: 'Damage numbers dodge the HUD and nearby names. Loot keeps each bonus together, touch hints clear the potion count, and cottage names stay inside the map. Zero, 2, 5 and lowercase L have clearer shapes. The start menu fits large text.',
    note: 'Staged at Graymore Keep · Full speed, largest text size. Includes simulated hits, loot and a map marker.'
  },
  {
    id: 'clear-digits', date: '2026-12-22', version: '2.29.4', category: 'Interface', title: 'Clearer numbers and full names', seconds: 6,
    description: 'A stepped 7 stands apart from the new foot on 1. Stronger joins keep both loops of 8 visible. Long hero names now use the available space and wrap across all five journal tabs.',
    note: 'Staged character sheet at full speed · Default and largest text sizes. Look for level 17, 78 points and 1,788 gold.'
  },
  {
    id: 'torch-return', date: '2026-12-22', version: '2.29.3', category: 'World', title: 'Back on patrol', seconds: 8,
    description: 'Guards and scouts put away their torches as soon as combat starts. They keep them stowed through the chase and the walk back, then raise them again when they resume patrol if it’s still night.',
    note: 'Staged encounter at Graymore Keep · Full speed.'
  },
  {
    id: 'tree-pan', date: '2026-12-22', version: '2.29.2', category: 'World', title: 'Steadier trees on the move', seconds: 6,
    description: 'Bark, needles and leafy crowns hold their detail as the camera moves. Branches still sway in the wind.',
    note: 'Staged camera pass at full speed · The Saffron Vale.'
  },
  {
    id: 'compact-dialogue', date: '2026-12-22', version: '2.29.1', category: 'Interface', title: 'Smaller dialogue boxes', seconds: 13,
    description: 'Dialogue boxes are 20% smaller. Speaker names, text and buttons scale with them. Choices sit together just above Leave, and you can still enlarge the text in Accessibility.',
    note: 'Two staged scenes at full speed · Henry at default text size and Elder Alden at the largest setting.'
  },
  {
    id: 'turning-winds', date: '2026-12-22', version: '2.29.0', category: 'World', title: 'The wind turns west', seconds: 10,
    description: 'Watch the leaves drift west as the wind picks up. Winds now ease between all compass directions, and tree crowns and hanging moss sway more steadily through each turn.',
    note: 'Staged grove at full speed · The Saffron Vale in high wind.'
  },
  {
    id: 'night-watch', date: '2026-12-22', version: '2.28.5', category: 'World', title: 'Torches on the night watch', seconds: 10,
    description: 'From sunset to sunrise, watch the torchlight move along the roads at Travelers Inn, Graymore Keep and Thelm. Scouts carry torches at the ruins too. Graymore guards sling their lion shields on their backs until the alarm sounds.',
    note: 'Staged day and night views at full speed · Graymore Keep, Travelers Inn and Thelm.'
  },
  {
    id: 'alden-millpond', date: '2026-12-22', version: '2.28.4', category: 'World', title: 'Alden points the way to Mara', seconds: 17,
    description: 'Tell Elder Alden about the vision at Graymore Keep. He sends you to Mara Reed at the millpond across from Henry’s wheat field. Ask him again before you speak to Mara and he’ll repeat the directions.',
    note: 'Staged conversation at full speed · Largest dialogue text setting.'
  },
  {
    id: 'upright-pines', date: '2026-12-22', version: '2.28.3', category: 'World', title: 'Straighter Frostlands pines', seconds: 5,
    description: 'Frostlands pines grow nearly straight from root to tip. Each tree keeps a slight lean, and the snow-covered branches still sway in gusts.',
    note: 'Staged grove at full speed · Three Frostlands pines in strong wind.'
  },
  {
    id: 'cottage-loot', date: '2026-12-22', version: '2.28.2', category: 'World', title: 'Treasure on the cottage rug', seconds: 6,
    description: 'Look in the center of the rug when you enter an abandoned cottage. About three in five have a treasure chest. Each cottage stays as you found it, and any gold or gear you leave behind will be there when you return.',
    note: 'Staged visit at full speed · Opening a chest and collecting both rewards.'
  },
  {
    id: 'henry-directions', date: '2026-12-22', version: '2.28.2', category: 'World', title: 'Henry hands back your pack', seconds: 16,
    description: 'Henry lifts the pack with both hands and waits for you to take its weight. After hearing about your vision, he sends you north to Elder Alden by the Great Hall. Alden can tell you where to find Mara Reed.',
    note: 'Staged close-up at full speed · Two excerpts from the farmhouse scene.'
  },
  {
    id: 'travelers-watch', date: '2026-12-22', version: '2.28.1', category: 'World', title: 'Graymore guards on patrol', seconds: 9,
    description: 'Two Graymore guards patrol Travelers Inn. Follow one past the cottage and the other down the store road. Town patrols vary their paths, slow into turns and stop to look around. Scouts at the ruins take their own pauses. Sentries keep their posts.',
    note: 'Staged view at full speed · Both guards follow their regular patrols.'
  },
  {
    id: 'crater-reach', date: '2026-12-22', version: '2.28.0', category: 'World', title: 'A wider crater in Old Hollow', seconds: 5,
    description: 'At Karatak’s Banishment, the ash rises to a rim 40 meters from the center. Follow the green cracks over the crest. The longest reach 45 meters into the clearing.',
    note: 'Staged aerial view at full speed · Old Hollow.'
  },
  {
    id: 'travelers-inn', date: '2026-12-22', version: '2.27.0', category: 'World', title: 'Travelers Inn', seconds: 13,
    description: 'Four roads meet at the first small town in the Crown Acres. The cottage and general store face the square. Follow the gold star into the inn, ask the innkeeper for a room or rest in a curtained bed.',
    note: 'Staged visit at full speed · The crossroads, innkeeper and guest beds.'
  },
  {
    id: 'henry-reed', date: '2026-12-22', version: '2.26.1', category: 'World', title: 'Henry knows both names', seconds: 33,
    description: 'Henry hands back your gear and listens to your account of the empty throne. Mara Reed, the seamstress, asked him about it four nights ago. Her son Kit disappeared the following night.',
    note: 'Opening scene at full speed · Henry’s farmhouse after the vision.'
  },
  {
    id: 'abandoned-inn', date: '2026-12-21', version: '2.26.0', category: 'World', title: 'The Abandoned Inn', seconds: 10,
    description: 'Follow the road southwest of Graymore Keep to a raised toll barrier. An old wagon stands behind the overgrown fence. Inside the inn, light falls through broken tiles onto overturned stools and spilled ale.',
    note: 'Staged walk at full speed · Crown Acres road, roof and taproom.'
  },
  {
    id: 'abandoned-cottages', date: '2026-12-21', version: '2.26.0', category: 'World', title: 'Light through broken roofs', seconds: 7,
    description: 'Ivy climbs the boarded windows of abandoned cottages across Andar. Look up at the exposed rafters, then find their shadows on the floor. Cobwebs stretch across the cold hearth.',
    note: 'Staged visit at full speed · An abandoned cottage in the Crown Acres.'
  },
  {
    id: 'centered-viewer', date: '2026-12-21', version: '2.25.2', category: 'Interface', title: 'Heroes turn in place', seconds: 6,
    description: 'In character creation and on the Character screen, your hero stays centered over the pedestal as you rotate. Watch the Necro-Knight’s scythe swing from side to side while the camera holds steady.',
    note: 'Staged full turn in character creation · Normal speed.'
  },
  {
    id: 'flush-panels', date: '2026-12-21', version: '2.25.1', category: 'World', title: 'Doors and windows sit flush', seconds: 6,
    description: 'Follow the red farmhouse door around to the side windows, then step inside to see the diamond panes. The boards and glass sit flat in their frames, while handles, sills and shutters keep their depth.',
    note: 'Staged close-ups at full speed · Farmhouse exterior, cottage interior and armoury.'
  },
  {
    id: 'treetops', date: '2026-12-21', version: '2.25.0', category: 'World', title: 'Eight tree shapes in every region', seconds: 12,
    description: 'Look for low forks in the Crown Acres, bright birch crowns in the Vale and wind-bent trees on Eyr’s coast. Twisted branches rise over Old Hollow, while broad crowns shade the Oathplain. Each snowy pine grows to a single tip.',
    note: 'Staged groves at full speed · Crown Acres, Saffron Vale, Eyr, Old Hollow, Oathplain and Frostlands.'
  },
  {
    id: 'rain-impact', date: '2026-12-21', version: '2.24.12', category: 'World', title: 'Rain on the rooftops', seconds: 5,
    description: 'Wind drives each drop onto the first surface in its path. Watch the spray bounce off tiles, leaves, armour and stone. Puddles keep their familiar rings.',
    note: 'Staged rain at full speed · A close look at the smithy roof, then the market street.'
  },
  {
    id: 'compass', date: '2026-12-21', version: '2.24.11', category: 'Movement', title: 'Straight ahead with WASD', seconds: 6,
    description: 'W moves north, D east, S south and A west. Hold two neighboring directions together to run diagonally at the same speed.',
    note: 'Staged movement at full speed · The four cardinal directions, then W + D and S + A.'
  },
  {
    id: 'star-timing', date: '2026-12-21', version: '2.24.10', category: 'Interface', title: 'Stars in time with Radiance', seconds: 4, audio: true,
    description: 'Four stars flash together as the golden beam fades. Three more rise in turn, each lighting up with a twinkle in Radiance.',
    note: 'Staged level gain at full speed · Turn on sound to follow the last three stars from left to right and back.'
  },
  {
    id: 'center-light', date: '2026-12-21', version: '2.24.9', category: 'Interface', title: 'Level Up in golden light', seconds: 4, audio: true,
    description: 'Radiance now shines through the center of your hero. A gold Level Up title appears as your new level pulses beside the heart. Level numbers always show whole numbers.',
    note: 'Staged level gain at full speed · The hero goes from level 9 to 10. Radiance plays at the default effects volume.'
  },
  {
    id: 'gold-award', date: '2026-12-21', version: '2.24.8', category: 'Audio', title: 'One jingle per gold pickup', seconds: 3, audio: true,
    description: 'Each pickup, kill reward, sale or bounty plays the gold jingle once. The counter ticks softly as it climbs. If you earn more gold right away, the new jingle replaces the previous one.',
    note: 'Staged pickup at full speed · The Paladin collects 250 gold in one pickup. Listen for a single jingle as the counter ticks from 123 to 373.'
  },
  {
    id: 'radiance', date: '2026-12-21', version: '2.24.7', category: 'Audio', title: 'Radiance on level up', seconds: 4, audio: true,
    description: 'A golden ring opens at your feet as Radiance sounds. A shaft of light rises behind you and breaks into sparks. Gaining several levels at once triggers one celebration.',
    note: 'Staged level gain at full speed · The hero earns the last point of XP. Radiance plays in isolation at the default effects volume.'
  },
  {
    id: 'coin-cluster', date: '2026-12-21', version: '2.24.6', category: 'Audio', title: 'A shorter gold jingle', seconds: 3, audio: true,
    description: 'Gold pickups now open with a handful of coins clinking together. The long first ring is gone, and the last coins still bounce and settle. Listen for the soft ticks as the total climbs.',
    note: 'Staged pickup at full speed · The Paladin collects ten gold by the chest. The pickup and counter sounds are isolated at the default effects volume.'
  },
  {
    id: 'rolling-gold', date: '2026-12-21', version: '2.24.5', category: 'Interface', title: 'Watch your gold count up and down', seconds: 4, audio: true,
    description: 'Gold jingles as you collect it. The counter grows a little and ticks faster through the first coins, then slows to show the exact total. Pick up more while it rolls and the count keeps going.',
    note: 'Staged HUD close-up at full speed · Two gains of 270 and 135 gold take the balance from 9,632 to 10,037. A purchase brings it back to 9,817. Pickup, purchase and counter sounds are isolated.'
  },
  {
    id: 'maelin-vey', date: '2026-12-21', version: '2.24.4', category: 'World', title: 'Maelin Vey in the Grand Hall', seconds: 4,
    description: 'The Regent of Eyr now wears the sapphire circlet and royal-blue mantle from the prologue. Swept silver hair, a short white beard and a gold cross on his breastplate complete the look.',
    note: 'Staged close-up at full speed · The camera circles Maelin beside the hearth in the Grand Hall of Thelm.'
  },
  {
    id: 'bright-coins', date: '2026-12-21', version: '2.24.3', category: 'Audio', title: 'A brighter jingle for gold', seconds: 3, audio: true,
    description: 'Coins ring higher and settle with a light metallic shimmer. Listen for the same quick pouch jingle when you earn gold from a kill, sell gear or claim a reward.',
    note: 'Staged at full speed · The Paladin picks up the gold beside an open chest. The pickup sound is isolated at the default effects volume.'
  },
  {
    id: 'guard-draw', date: '2026-12-21', version: '2.24.2', category: 'Combat', title: 'Guards draw on alarm', seconds: 6,
    description: 'Graymore guards draw their swords and Thelm paladins lift their hammers as soon as they go on alert. They keep their weapons in hand through the chase and stow them on the way back.',
    note: 'Staged at full speed · A Graymore patrol chases a bandit, then a Thelm paladin draws on the harbour steps.'
  },
  {
    id: 'handheld-treasure', date: '2026-12-21', version: '2.24.2', category: 'Audio', title: 'Coin pouch and chest jingles', seconds: 12, audio: true,
    description: 'Gold from kills, pickups, sales and rewards jingles like coins settling into a pouch. The pouch and all five chest melodies now share the 32-bit handheld sound of the music.',
    note: 'Staged at full speed · Listen for the pouch first, then Common through Legendary chests in order. Treasure sounds are isolated at the default effects volume.'
  },
  {
    id: 'kill-coins', date: '2026-12-21', version: '2.24.1', category: 'Audio', title: 'Hear gold from a kill', seconds: 3, audio: true,
    description: 'The purse clinks as soon as a defeated enemy awards gold. Several quick rewards share one sound. Gold from an elite still clinks when you pick it up.',
    note: 'Staged at full speed · The Rogue earns one gold on the finishing hit. The coin sound is isolated at the default effects setting.'
  },
  {
    id: 'pursuit-outline', date: '2026-12-21', version: '2.24.1', category: 'Combat', title: 'Red outlines within 25 meters', seconds: 3,
    description: 'Scenery hides distant enemies even during a chase. Within 25 meters a red outline shows the hidden parts of a pursuer and their weapon. The chase continues until the gap reaches 100 meters.',
    note: 'Staged at full speed · The camera follows a bandit closing in on the hero off screen. Watch the outline appear behind the rock.'
  },
  {
    id: 'dagger-finish', date: '2026-12-21', version: '2.24.1', category: 'Weapons', title: 'Paired daggers keep their finish', seconds: 3,
    description: 'Each of the eleven dagger designs keeps its original finish and blade length when fitted with a shorter grip. Both hands and the dropped weapon use the same model.',
    note: 'Staged at full speed · A Rogue draws and puts away the legendary Red Ledger pair.'
  },
  {
    id: 'chest-jingles', date: '2026-12-21', version: '2.24.0', category: 'Audio', title: 'Hear the rarity of your loot', seconds: 10, audio: true,
    description: 'The chest plays two notes for Common gear and adds a note for each higher tier. Legendary gear gets a six-note flourish.',
    note: 'Five staged openings at full speed with isolated game sounds · Common, Uncommon, Rare, Epic, then Legendary. The left beam shows the gear tier.'
  },
  {
    id: 'chest-spill', date: '2026-12-21', version: '2.24.0', category: 'World', title: 'Golden light spills from open chests', seconds: 3, audio: true,
    description: 'Golden rays and sparks rise as the lid opens. Gear and coins land separately. Leave either behind and it will still be there when you return, even after a reload.',
    note: 'Staged at full speed · A Common chest with the opening jingle and loot sounds isolated.'
  },
  {
    id: 'longer-roll', date: '2026-12-21', version: '2.24.0', category: 'Movement', title: 'An eight-meter dodge roll', seconds: 3,
    description: 'Roll almost 21% farther in the same 0.46 seconds. The dodge window, stamina cost and cooldown stay the same.',
    note: 'Staged at full speed · A stationary camera shows the roll and the short braking step that follows.'
  },
  {
    id: 'direct-sheathing', date: '2026-12-21', version: '2.24.0', category: 'Weapons', title: 'Weapons rest directly on your outfit', seconds: 3,
    description: 'All six classes put weapons away without leather holders. The one-handed sword sits lower across the back. Rangers keep their quiver.',
    note: 'Staged at full speed · Watch the Warrior return the sword to the shoulder.'
  },
  {
    id: 'rogue-basics', date: '2026-12-21', version: '2.24.0', category: 'Combat', title: 'Rogue basic attacks deal 15% less damage', seconds: 3,
    description: 'The reduction applies to the whole basic attack chain, including finishers. Skill damage and attack speed stay the same.',
    note: 'Staged at full speed · A Rogue chains dagger strikes against a stationary guard.'
  },
  {
    id: 'quiet-dodge', date: '2026-12-21', version: '2.24.0', category: 'Audio', title: 'A quieter roll', seconds: 3, audio: true,
    description: 'The roll sound plays at half its previous gain and still follows the sound effects slider.',
    note: 'Staged at full speed · The roll sound is isolated at the default effects setting.'
  },
  {
    id: 'purse-clink', date: '2026-12-21', version: '2.24.0', category: 'Audio', title: 'A clink when gold reaches your purse', seconds: 3, audio: true,
    description: 'Pick up coins, sell gear or claim a gold reward to hear a short clink. Rapid pickups share one sound. Ordinary kill rewards stay quiet.',
    note: 'Staged at full speed · Listen for the isolated clink as the Paladin takes the coins and leaves the gear.'
  },
  {
    id: 'pad-confirm', date: '2026-12-21', version: '2.24.0', category: 'Interface', title: 'Controller confirm through scene changes', seconds: 4,
    description: 'Confirming a menu choice that closes the screen now finishes cleanly, including when you start a new hero.',
    note: 'Staged at full speed · Controller input selects a Paladin and starts the opening story.'
  },
  {
    id: 'ranger-spacing', date: '2026-12-21', version: '2.23.3', category: 'Combat', title: 'Bandit Rangers make room to shoot', seconds: 4,
    description: 'Rush a Bandit Ranger and they’ll back away before drawing their bow. Block their retreat and they’ll still take a close shot.',
    note: 'Staged at full speed on the Eyr coast · The Ranger starts two meters away. Watch them back up again as the hero closes in.'
  },
  {
    id: 'creator-footer', date: '2026-12-21', version: '2.23.2', category: 'Interface', title: 'From Change class to Play', seconds: 4,
    description: 'The character creator keeps your outfit on display. With Show model removed, you can move straight between Change class and Play using the arrow keys or D-pad.',
    note: 'Staged at full speed · Watch the gold focus outline move between the two buttons.'
  },
  {
    id: 'guard-refuge', date: '2026-12-21', version: '2.23.1', category: 'Combat', title: 'A chase into Thelm', seconds: 4,
    description: 'Enemies can’t spawn within 250 meters of a town center, but they can follow you across the border. Once they give chase, put 100 meters between you and each pursuer to escape. Breaking sight alone won’t shake them.',
    note: 'Staged at full speed · The final stretch of a chase that started 256 meters from Thelm’s center. The watch spots the bandit and drives him off.'
  },
  {
    id: 'town-watch', date: '2026-12-18', version: '2.23.0', category: 'Combat', title: 'The town watch gives chase', seconds: 4,
    description: 'Patrols step aside as you pass. In Thelm and Graymore Keep, guards who spot an enemy call nearby guards and chase it off, even mid-attack. Enemies also keep their spacing through crowded doorways and slide along walls.',
    note: 'Staged at full speed in Thelm · A patrol makes room, then drives off a wolf. Normal spawn limits keep enemies outside town.'
  },
  {
    id: 'roots-on-stone', date: '2026-12-18', version: '2.22.4', category: 'World', title: 'Rock shelves under the cliff gardens', seconds: 4,
    description: 'Bushes and grasses on the cliffs of Thelm sit on flat shelves cut into the rock. Wild plants in Eyr also need even ground around their roots.',
    note: 'Staged harbour views at full speed · East and west cliffs'
  },
  {
    id: 'eyr-gardens', date: '2026-12-18', version: '2.22.3', category: 'World', title: 'Living gardens on the cliffs of Eyr', seconds: 4,
    description: 'Layered stone runs down the cliffs of Thelm. Coastal trees, flowering briars and grasses now sway with the wind along the ferry stairs, cliff ledges and palace terraces.',
    note: 'Staged at full speed · Ferry stairs and a harbour view in Thelm'
  },
  {
    id: 'eyr-pools', date: '2026-12-18', version: '2.22.2', category: 'World', title: 'Reflections return to the high ground', seconds: 4,
    description: 'Puddles in Eyr and the Saffron Vale now reflect your character and nearby scenery even high above sea level. Watch your reflection ripple as you walk through standing water after the rain.',
    note: 'Staged gameplay at full speed · Rain and overcast skies at the Salt Croft in Eyr'
  },
  {
    id: 'ledge-stop', date: '2026-12-18', version: '2.22.1', category: 'Movement', title: 'Stop at cliff edges', seconds: 4,
    description: 'Walking, sprinting and rolling stop short of steep drops. Turn along the edge or back away, and use the stairs to reach the harbour.',
    note: 'Staged at full speed · Above the ferry stairs in Thelm'
  },
  {
    id: 'pack-angles', date: '2026-12-18', version: '2.22.0', category: 'Combat', title: 'Every enemy looks for an opening', seconds: 6,
    description: 'Wolves circle at biting distance and switch sides when their path closes. Lone archers and casters check for clear shots as they move. Every enemy, including elites, can now look for an open flank.',
    note: 'Staged at full speed · Three wolves surround a Warrior in the Crown Acres'
  },
  {
    id: 'flank-pressure', date: '2026-12-18', version: '2.21.0', category: 'Combat', title: 'Bandits close in from both sides', seconds: 6,
    description: 'One fighter presses while others circle toward open ground or cut ahead of your run. Rangers look for a clear angle across the fight. Break sight or use a wall to take a flank away.',
    note: 'Staged encounter at full speed · Three Bandits against a Warrior'
  },
  {
    id: 'quick-bites', date: '2026-12-18', version: '2.20.1', category: 'Combat', title: 'Faster attacks and a full-body wolf bite', seconds: 6,
    description: 'Enemies pause less between attacks. Ordinary swings and shots repeat about every 1.5 seconds, with the same time to dodge. Wolves push off with their hind legs and drive their shoulders into each bite, keeping their necks at a natural length.',
    note: 'Staged encounter · Four bites at full speed, then one bite at one-third speed'
  },
  {
    id: 'ranger-flight', date: '2026-12-18', version: '2.20.0', category: 'Combat', title: 'Bandit Rangers take aim on the Eyr coast', seconds: 4,
    description: 'Bandits and bow-wielding Rangers now patrol Eyr together. Watch for an arrow as the Ranger draws. Wolves run in their own packs, and enemies share sightings only with allies in their faction.',
    note: 'Staged encounter on the Eyr coast · Quarter-speed replay'
  },
  {
    id: 'tall-walk', date: '2026-12-18', version: '2.19.48', category: 'Movement', title: 'A taller walking stride', seconds: 8,
    description: 'Heroes and townsfolk walk with their shoulders over their hips. The planted leg straightens as the other knee bends to carry the foot forward.',
    note: 'Staged at full speed · Warrior and Rogue walking with Tall and Original proportions'
  },
  {
    id: 'upright-stance', date: '2026-12-18', version: '2.19.47', category: 'Movement', title: 'Standing tall at rest', seconds: 6,
    description: 'Heroes and townsfolk stand taller when they stop. Their shoulders settle over their hips and their feet stay planted as they shift their weight.',
    note: 'Staged at full speed · Warrior and Rogue at rest, with Tall and Original proportions'
  },
  {
    id: 'direct-daggers', date: '2026-12-17', version: '2.19.46', category: 'Weapons', title: 'Daggers sit flush at the hips', seconds: 4,
    description: 'Both dagger guards tuck directly into the waistband. The grips point forward and the blades angle back along your hips.',
    note: 'Staged at full speed · Close-up of the Rogue drawing and sheathing both daggers'
  },
  {
    id: 'dagger-fit', date: '2026-12-17', version: '2.19.45', category: 'Weapons', title: 'Draw and attack with one tap', seconds: 9,
    description: 'Press X on the keyboard or D-pad Right to draw or sheathe. Tap Attack once from sheathed to strike or shoot. Paired daggers now fasten to the belt and have 15% shorter hilts. Hold LT/L2 and press D-pad Right to cycle nearby interactions.',
    note: 'Staged at full speed · A manual draw and return, then one attack tap with the daggers sheathed'
  },
  {
    id: 'hall-boards', date: '2026-12-17', version: '2.19.44', category: 'World', title: 'Bounty boards at both Great Halls', seconds: 8,
    description: 'In Ninth Lamp and Tithecross, follow the main road to the Great Hall. The bounty board stands just left of the entrance with a clear path to the doors. Thelm and Graymore Keep retain their existing locations.',
    note: 'Staged at full speed · Approach from the road, switch to View bounties, then step away in each city'
  },
  {
    id: 'bounty-availability', date: '2026-12-17', version: '2.19.44', category: 'Interface', title: 'Bounty marks stay visible', seconds: 7,
    description: 'Every bounty board keeps its gold exclamation mark when work or a reward is available, even as the board lights up. The mark disappears during an unfinished hunt. A dark edge keeps it readable against snow and bright windows.',
    note: 'Staged at full speed · Hover at the Grand Hall in Thelm, then walk up in Thelm and Graymore Keep'
  },
  {
    id: 'thelm-bounty-board', date: '2026-12-17', version: '2.19.43', category: 'World', title: 'Bounties at the Grand Hall doors', seconds: 6,
    description: 'Find Thelm’s bounty board just left of the Grand Hall doors. The sentry stands farther to the side so you can see the notices from the courtyard and walk straight to the entrance.',
    note: 'Staged at full speed · Hover over the board, walk up, select View bounties, then step away'
  },
  {
    id: 'gold-interactions', date: '2026-12-17', version: '2.19.43', category: 'Interface', title: 'Gold outlines for interactions', seconds: 9,
    description: 'Hover over someone you can talk to or an object you can use to see a gold outline. It also appears when you get close enough to interact, even on a controller or touchscreen. The old downward arrow is gone.',
    note: 'Staged at full speed · Hover over a sentry and the well, then walk into and out of reach'
  },
  {
    id: 'relaxed-stance', date: '2026-12-17', version: '2.19.42', category: 'Movement', title: 'Relaxed arms from idle to walk', seconds: 16,
    description: 'Players, residents, guards and human enemies keep their free arms closer to their sides. Elbows stay bent at rest, and hands swing forward and back as each step begins and settles.',
    note: 'Staged at full speed · Rear gameplay view, then three pairs starting and stopping'
  },
  {
    id: 'hip-daggers', date: '2026-12-17', version: '2.19.42', category: 'Weapons', title: 'A dagger at each hip', seconds: 9.6,
    description: 'The Rogue carries each dagger directly against the side of the waist. The grips face forward and the blades angle back. Each hand reaches down to its own hip to draw and return the blade.',
    note: 'Staged at half speed · Front and three-quarter views with two outfits'
  },
  {
    id: 'weapon-transitions', date: '2026-12-17', version: '2.19.42', category: 'Weapons', title: 'Smoother draws and returns', seconds: 14.4,
    description: 'The Warrior’s free hand clears the coat as the sword comes over the shoulder. Axes and long blades turn into guard more smoothly. The scythe follows both hands through a quick draw and roll, and the Ranger’s fingers meet the arrow at higher attack speeds.',
    note: 'Staged at half speed · Sword, both axes, paired daggers, scythe draw and roll'
  },
  {
    id: 'matched-rings', date: '2026-12-17', version: '2.19.41', category: 'Combat', title: 'One ring in red and gold', seconds: 5,
    description: 'The red target ring now matches the gold movement ring in size, line weight and glow. It stays centered beneath the selected enemy.',
    note: 'Staged wolf attack · One-third speed'
  },
  {
    id: 'centered-target', date: '2026-12-17', version: '2.19.40', category: 'Combat', title: 'Red rings centered on targets', seconds: 8,
    description: 'The red ring shares the center of the enemy selection hitbox. Watch it follow the wolf’s torso as the wolf crouches, leaps and lands.',
    note: 'Staged wolf attacks · One-third speed'
  },
  {
    id: 'pixel-warnings', date: '2026-12-17', version: '2.19.39', category: 'Combat', title: '32-bit combat markers', seconds: 7,
    description: 'Dark outlines and bright pixel bands separate the red target ring from orange attack cones, leap circles and ranged aim lines. A teal flash marks the perfect dodge window.',
    note: 'Staged wolf attacks · One-third speed'
  },
  {
    id: 'wolf-charge', date: '2026-12-17', version: '2.19.39', category: 'Combat', title: 'A crouch before the pounce', seconds: 7,
    description: 'Wolves sink onto their haunches, spring forward with their front paws outstretched and dip their shoulders as they land. Watch for the crouch before the bite.',
    note: 'Staged wolf leap · Full speed, then one-third speed'
  },
  {
    id: 'natural-stride', date: '2026-12-17', version: '2.19.38', category: 'Movement', title: 'A more natural stride', seconds: 10,
    description: 'Humans keep their elbows closer to their sides and swing their hands forward and back as they walk. Their hips shift less from side to side. Rangers shorten the backswing just enough to clear a stowed bow.',
    note: 'Six classes at full speed · Front, side and rear views, then a run'
  },
  {
    id: 'bold-bounty', date: '2026-12-17', version: '2.19.37', category: 'World', title: 'Bolder bounty markers', seconds: 5,
    description: 'The gold exclamation point above each city board has a 20% thicker stem and a 20% wider dot. Both keep their rounded shape and gentle bob.',
    note: 'Staged approach in Graymore at full speed · Camera orbit'
  },
  {
    id: 'round-bounty', date: '2026-12-17', version: '2.19.36', category: 'World', title: 'Round gold bounty markers', seconds: 5,
    description: 'A fine gold stem with rounded ends floats above a little gold sphere. The exclamation point keeps its slender shape from every side of the board.',
    note: 'Staged approach in Graymore at full speed · Camera orbit'
  },
  {
    id: 'slim-bounty', date: '2026-12-17', version: '2.19.35', category: 'World', title: 'Slimmer gold bounty markers', seconds: 5,
    description: 'The gold exclamation points above city boards have a slimmer stem and a smaller dot. Light catches the rounded corners as you move past.',
    note: 'Staged approach in Graymore at full speed · Camera orbit'
  },
  {
    id: 'gold-bounty', date: '2026-12-17', version: '2.19.34', category: 'World', title: 'Solid gold bounty markers', seconds: 5,
    description: 'The gold exclamation point above each city board now lines up with the notices. Watch the light catch its beveled edges as the camera moves around Graymore’s board.',
    note: 'Staged approach at full speed · Camera orbit for a closer look'
  },
  {
    id: 'ground-warnings', date: '2026-12-17', version: '2.19.33', category: 'Combat', title: 'Attack warnings stay on the ground', seconds: 8,
    description: 'Enemy cones, leap targets and ranged aim lines follow the terrain. Watch the orange lines pass under boots and paws as the wolf attacks. Teal still marks the perfect dodge window.',
    note: 'Staged wolf attacks · One-third speed'
  },
  {
    id: 'bounty-mark', date: '2026-12-17', version: '2.19.32', category: 'World', title: 'Gold marks on bounty boards', seconds: 5,
    description: 'Look for a floating gold ! at any city board when you can take a bounty or claim a reward. In Graymore, the board now sits parallel to the stone curb with the notices facing the walkway.',
    note: 'Staged approach in Graymore at full speed'
  },
  {
    id: 'movement-mix', date: '2026-12-17', version: '2.19.31', category: 'Audio', title: 'Hear enemies approach', seconds: 6, audio: true,
    description: 'Your dry footsteps, rolls and grass rustle are 10% quieter. Listen as the Bandit approaches at the same pace. Nearby enemies now match your movement volume and fade gradually with distance.',
    note: 'Staged encounter at full speed · Music and ambience muted · No preview volume boost'
  },
  {
    id: 'graymore-board', date: '2026-12-17', version: '2.19.29', category: 'World', title: 'Graymore bounty board', seconds: 5,
    description: 'The notices now face northeast along the walkway to Graymore Keep. Approach from the gate side to view bounties.',
    note: 'Staged approach at full speed · Camera facing back down the walkway'
  },
  {
    id: 'grass-rustle', date: '2026-12-17', version: '2.19.28', category: 'Audio', title: 'Rustling grass', seconds: 6, audio: true,
    description: 'Listen as you brush through the grass, then stop and hear a Bandit approach. The rustle gets softer with distance and fades when you reach a clear path.',
    note: 'Staged encounter at full speed · Music and ambience muted · Effects boosted equally for the preview'
  },
  {
    id: 'target-ring', date: '2026-12-17', version: '2.19.27', category: 'Combat', title: 'Red target ring', seconds: 4,
    description: 'A red circle follows the feet of your current target. The gold circle still marks where you’re heading.',
    note: 'Staged encounter at full speed'
  },
  {
    id: 'bandits', date: '2026-12-17', version: '2.19.26', category: 'Combat', title: 'Brigands are now Bandits', seconds: 4,
    description: 'The dagger fighters in the Crown Acres now show Bandit above their health bars. They still close in for a stab with paired daggers.',
    note: 'Staged encounter at full speed'
  },
  {
    id: 'quiet-mix', date: '2026-12-17', version: '2.19.25', category: 'Audio', title: 'Quieter music and ambience', seconds: 6, audio: true,
    description: 'Music and ambient sounds are 9% quieter, giving footsteps more room on grass and dirt. Your saved volume settings stay in place.',
    note: 'Staged gameplay at full speed · Default settings · No preview volume boost'
  },
  {
    id: 'field-steps', date: '2026-12-17', version: '2.19.24', category: 'Audio', title: 'Footsteps on grass and dirt', seconds: 6, audio: true,
    description: 'Listen for the rustle of grass and the soft thump of boots on the dirt path. Your steps carry over the music, with nearby creatures quieter behind you.',
    note: 'Staged gameplay at full speed · Default music, ambience and effects levels · No preview volume boost'
  },
  {
    id: 'soft-sole', date: '2026-12-17', version: '2.19.23', category: 'Audio', title: 'Softer boots and paws', seconds: 9, audio: true,
    description: 'Listen for the soft scuff of cloth, the firmer tread of leather and the weight of plate on cobblestones. Footsteps have lost their metallic ring, and puddles still splash as before.',
    note: 'Staged gameplay at full speed · Music and ambience muted · All three takes boosted equally for comparison'
  },
  {
    id: 'smooth-descent', date: '2026-12-17', version: '2.19.21', category: 'Movement', title: 'Smoother stair descents', seconds: 9,
    description: 'Your knees bend to clear each step, keeping your upper body steady as you run down to Thelm’s harbor. The same change smooths out walking down the Great Hall stairs and stepping out of raised doorways.',
    note: 'Staged gameplay at full speed · Running and walking down Thelm’s harbor stairs, then descending the steps in the locked Great Hall'
  },
  {
    id: 'longer-climb', date: '2026-12-17', version: '2.19.22', category: 'Combat', title: 'More time at each level', seconds: 6,
    description: 'Each level takes 50% more XP, bringing the journey to level 50 to roughly 36 hours at a steady pace. Your current XP bar keeps its progress.',
    note: 'Staged character screens at levels 0, 25 and 49 · One ordinary on-level defeat each'
  },
  {
    id: 'steady-guard', date: '2026-12-17', version: '2.19.19', category: 'Combat', title: 'Steadier shoulders and shields', seconds: 22.5,
    description: 'Heroes keep their elbows clear of their ribs as they draw, strike and recover. The one-handed sword sweeps up into guard in one motion, and the shield stays braced against the forearm on the run.',
    note: 'Staged gameplay at half speed · Sword draw, shield movement and axe return, followed by attacks from the other five classes'
  },
  {
    id: 'road-to-fifty', date: '2026-12-17', version: '2.19.20', category: 'Combat', title: 'A longer road to level 50', seconds: 6,
    description: 'Reaching level 50 now takes about 24 hours at a steady pace. Existing heroes keep their level and progress toward the next one.',
    note: 'Staged character screens at levels 0, 25 and 49 · One ordinary on-level defeat each'
  },
  {
    id: 'character-orbit', date: '2026-12-17', version: '2.19.17', category: 'Interface', title: 'Turn your character with the right stick', seconds: 6,
    description: 'Move the right stick left or right to inspect your gear. Use the bumpers to switch pages and return to Character.',
    note: 'Staged gameplay at full speed · Character, Inventory and back'
  },
  {
    id: 'retro-footfalls', date: '2026-12-17', version: '2.19.18', category: 'Audio', title: 'Retro footsteps', seconds: 9, audio: true,
    description: 'Boots and paws have a lower, softer sound that fits the thud when you bump into a wall. Listen for the difference between cloth, leather and plate on the same stretch of stone.',
    note: 'Staged gameplay at full speed · Music and ambience muted · All three takes boosted equally for comparison'
  },
  {
    id: 'soft-armor-steps', date: '2026-12-17', version: '2.19.16', category: 'Audio', title: 'A softer tread', seconds: 9, audio: true,
    description: 'Hear cloth, leather and plate on the same cobblestones. Cloth has a soft rustle, leather a muted creak and plate a faint metallic tick. Puddles keep their familiar splash.',
    note: 'Staged gameplay at full speed · Music and ambience muted · All three recordings boosted equally for comparison'
  },
  {
    id: 'shared-hotbar', date: '2026-12-17', version: '2.19.15', category: 'Interface', title: 'One hotbar for keyboard and gamepad', seconds: 5,
    description: 'Switch from keyboard and mouse to a controller and the button labels change in place. Skills and potions stay in the same slots, with no extra panel above the bar.',
    note: 'Staged gameplay at full speed · Keyboard to gamepad halfway through'
  },
  {
    id: 'acres-music', date: '2026-12-17', version: '2.19.14', category: 'Audio', title: 'A quieter Crown Acres', seconds: 10, audio: true,
    description: 'The lute and strings carry the opening and grasslands theme without the repeating high flute phrase.',
    note: 'Staged gameplay at full speed · Isolated game score · Tap play for sound'
  },
  {
    id: 'steady-surfaces', date: '2026-12-17', version: '2.19.13', category: 'World', title: 'Steady surfaces at Graymore', seconds: 8,
    description: 'The gold rays of Graymore’s sun seal stay sharp as you cross the square. The throne cushion and armrests no longer flash between fabric and wood. The same fix keeps stonework, shop rugs and lily pads from flickering elsewhere in Andar.',
    note: 'Staged gameplay at full speed · Graymore square and the locked Great Hall'
  },
  {
    id: 'hall-light', date: '2026-12-17', version: '2.19.12', category: 'World', title: 'Daylight in the Great Hall', seconds: 10,
    description: 'The view through Graymore’s arched windows changes with the sun and clouds outside. Watch the light fade across the throne and the lion banners as candlelight takes over.',
    note: 'Staged time-lapse inside the locked hall · One full day in ten seconds at 180× speed'
  },
  {
    id: 'grounded-steps', date: '2026-12-17', version: '2.19.12', category: 'Movement', title: 'Sure footing on stone steps', seconds: 12,
    description: 'Boots now land on raised doorsteps and follow individual treads up and down stairs. The stone railings and landing posts along Thelm’s harbor descent also stop movement at their visible edges.',
    note: 'Staged gameplay at full speed · Henry’s farmhouse, Thelm’s harbor and the steps inside the locked Great Hall'
  },
  {
    id: 'roadside-grass', date: '2026-12-17', version: '2.19.11', category: 'World', title: 'Grass along the road', seconds: 5,
    description: 'Short tufts now grow right up to the dirt in uneven patches, leaving the worn centre of the road clear.',
    note: 'Staged gameplay at full speed'
  },
  {
    id: 'terrain-footsteps', date: '2026-12-17', version: '2.19.10', category: 'Audio', title: 'Footsteps across the island', seconds: 9,
    description: 'Listen for boots in grass, a wolf’s lighter tread, then the tap of boots on cobblestones. Nearby enemies and allies now sound different underfoot as the ground changes. Puddles keep their original splash.',
    note: 'Staged gameplay at full speed · Music and ambience muted, footstep audio boosted for the preview'
  },
  {
    id: 'graymore-standards', date: '2026-12-17', version: '2.19.9', category: 'World', title: 'Lion banners at Graymore', seconds: 12,
    description: 'Follow the gold lions up the hill to Graymore’s Great Hall. The tower banners and roadside standards now match the tapestries inside. Look for the shorter tail with a single curve on the throne room carpet and in the illustrated prologue, too.',
    note: 'Staged gameplay at full speed · Tower, approach, gate, tapestry and carpet inside the locked hall'
  },
  {
    id: 'painted-flags', date: '2026-12-17', version: '2.19.8', category: 'World', title: 'Painted emblems', seconds: 12,
    description: 'Eyr’s gold lilies follow every fold of Thelm’s flags and the curve of the flagship’s sail. Look closely at both sides as the cloth turns in the wind. Hanging banners across Andar now carry their designs directly on the fabric too.',
    note: 'Staged gameplay at full speed · Harbor flag, both faces of the royal sail and a view from the water'
  },
  {
    id: 'graymore-lion', date: '2026-12-17', version: '2.19.7', category: 'World', title: 'Graymore’s gold lion', seconds: 12,
    description: 'Crimson banners fly over Graymore Keep. The watch carries red shields with gold lions. In the Great Hall, the lion on the tapestries appears again on the red carpet just before the throne steps, at the same scale as in the council painting.',
    note: 'Staged gameplay at full speed · Watch patrol, keep, locked hall interior and illustrated prologue'
  },
  {
    id: 'ehad-warhammers', date: '2026-12-17', version: '2.19.7', category: 'Weapons', title: 'War hammers of Ehad', seconds: 9,
    description: 'Thelm’s paladins carry silver war hammers with blue enamel and a sapphire set in the Order’s gold cross. Two leather straps keep each hammer stowed across the cloak on patrol.',
    note: 'Staged gameplay at full speed · Close-up and two views of a paladin on patrol'
  },
  {
    id: 'coast-gulls', date: '2026-12-17', version: '2.19.6', category: 'World', title: 'Gulls over the coast', seconds: 12,
    description: 'Watch for black-tipped wings over Thelm’s piers, the mainland cliffs and Eclipse Island. Small flocks bank, glide and beat their wings in the daylight. They disappear at night and when motion is off.',
    note: 'Staged gameplay at full speed · Following the gulls across Thelm’s harbor'
  },
  {
    id: 'thelm-shipwright', date: '2026-12-17', version: '2.19.5', category: 'World', title: 'A closer look at Thelm’s boats', seconds: 12,
    description: 'The flagship’s arched windows follow the hull, and its wheel now clears the blue sail. Brass rails trace the cutters’ bows. Each rowboat carries a pair of tapered oars across fitted benches.',
    note: 'Staged gameplay at full speed · Flagship, stern gallery, cutter and rowboat'
  },
  {
    id: 'thelm-harbor-fleet', date: '2026-12-17', version: '2.19.4', category: 'World', title: 'Thelm’s harbor fleet', seconds: 12,
    description: 'A two-masted ship flies Eyr’s blue and gold above the quays. Two ivory-sailed cutters and a pair of open rowing boats rock gently beside her. Look for the wheel and lanterns above the stern cabin.',
    note: 'Staged gameplay at full speed · Caravel, cutter, rowing boat and the view across the bay'
  },
  {
    id: 'stowed-hammers', date: '2026-12-17', version: '2.19.3', category: 'Weapons', title: 'Hammers on the march', seconds: 9,
    description: 'Thelm’s paladins now carry their war hammers across their backs. Twin leather straps hold the haft above the blue cloak, leaving both hands free on patrol and at the gate.',
    note: 'Staged gameplay at full speed · Rear and front patrol views, then a Grand Hall sentry'
  },
  {
    id: 'ehad-paladins', date: '2026-12-17', version: '2.19.2', category: 'World', title: 'Paladins of the Order of Ehad', seconds: 9,
    description: 'Thelm’s six sentries and four patrolling paladins wear the silver plate and royal-blue cloaks from the Order’s story painting. Look for the gold cross on their breastplates and cloaks as they pass the Grand Hall banners.',
    note: 'Staged gameplay at full speed · A Grand Hall sentry and two views of a patrol'
  },
  {
    id: 'thelm-building-scale', date: '2026-12-17', version: '2.19.1', category: 'World', title: 'Full-height homes on Thelm’s quays', seconds: 9,
    description: 'Both sides of the harbor now share the upper town’s door height and room depth. Two full storeys fit behind each narrow waterfront facade, and the striped awnings clear even the tallest residents.',
    note: 'Staged gameplay at full speed · South and north quays, then the view across the harbor'
  },
  {
    id: 'thelm-south-quay', date: '2026-12-17', version: '2.19.0', category: 'World', title: 'Thelm’s south quay', seconds: 15,
    description: 'Follow the curve of the harbor south from the ferry bell. Eight ivory houses with blue roofs now line the walk beneath the aqueduct, just as the waterfront continues around the bay in Ehad’s view of Thelm.',
    note: 'Staged gameplay at full speed · Harbor approach, run along the south quay and the original lookout painting'
  },
  {
    id: 'door-names', date: '2026-12-17', version: '2.18.1', category: 'Interface', title: 'Just the name above the door', seconds: 3.5,
    description: 'Door labels now show the name of the home or cottage without revealing whether an unread book awaits you. You can still find clues in Collected writings.',
    note: 'Staged gameplay at full speed · Approaching the bell keeper’s cottage on Eclipse Island'
  },
  {
    id: 'indoor-lore', date: '2026-12-17', version: '2.18.0', category: 'World', title: 'Inside the bell keeper’s cottage', seconds: 8,
    description: 'All 21 lore books now belong to a place in their story. Search 12 local homes, four abandoned cottages and five dungeon chambers. The compass leads to the right door, and the “Book inside” hint disappears once you’ve read it.',
    note: 'Staged gameplay at full speed · Finding The Second Funeral on Eclipse Island'
  },
  {
    id: 'fitted-back-draws', date: '2026-12-17', version: '2.17.1', category: 'Weapons', title: 'From the back into guard', seconds: 15,
    description: 'Watch the Warrior and Paladin reach over a shoulder for a sword or swing a heavy haft around the hip. The leather straps follow the coat on the run and give as the hand closes.',
    note: 'Staged gameplay at full speed · Rear and side views of six sword, axe and hammer setups'
  },
  {
    id: 'belts-and-bows', date: '2026-12-17', version: '2.17.1', category: 'Weapons', title: 'Rear belt, longbow and crossed blades', seconds: 15,
    description: 'The Rogue draws both knives from the back of the belt. The Ranger slides the bow out from under the quiver. The Mage’s staff and wand sit clear of the hat, and the Necro-Knight’s crossed blades rest in separate straps.',
    note: 'Staged gameplay at full speed · Staff, wand, paired daggers, bow, scythe and dual runeblades'
  },
  {
    id: 'shared-humanoids', mediaRevision: 33, date: '2026-12-17', version: '2.17.0', category: 'Movement', title: 'A shared stride across Andar', seconds: 12,
    description: 'Townspeople and humanoid foes now use the same body proportions, turns, stops and foot placement as your hero. Watch a bandit guard swing a sword and a scout strike with paired daggers using the Warrior and Rogue attacks.',
    note: 'Staged gameplay at full speed · 60 fps · Orren, a Graymore patrol and two bandit encounters'
  },
  {
    id: 'lion-shields', date: '2026-12-17', version: '2.16.5', category: 'Weapons', title: 'The golden lion of Graymore', seconds: 12,
    description: 'Graymore’s warriors carry one-handed swords and blue shields with a raised gold lion. The shields stay upright as the guards turn and walk. Thelm’s paladins carry two-handed war hammers.',
    note: 'Staged gameplay at full speed · Graymore gate, patrol, market and Thelm sentry'
  },
  {
    id: 'graymore-watch', date: '2026-12-17', version: '2.16.4', category: 'World', title: 'The Graymore watch', seconds: 9,
    description: 'Five warriors wear the blue and gold of Graymore Keep. Talk to the sentries at the Great Hall and market well, or follow the lone guard patrolling the lower road. In Thelm, every guard is a paladin of the Order of Ehad.',
    note: 'Staged gameplay at full speed · Great Hall, lower road and market'
  },
  {
    id: 'thelm-harbor-steps', date: '2026-12-17', version: '2.16.3', category: 'World', title: 'Thelm’s harbor steps', seconds: 18,
    description: 'Five short flights of stone steps link the upper town to the quay. The narrower staircase fits between the cliff gardens, with four level landings on the way down. Look for the same steps in the paintings of Thelm.',
    note: 'Staged gameplay at full speed · Harbor approach, full descent, city lookout and two prologue excerpts'
  },
  {
    id: 'thelm-skyline', date: '2026-12-17', version: '2.16.2', category: 'World', title: 'Thelm from the bay', seconds: 18,
    description: 'A single row of blue-roofed houses lines the quay below Thelm’s white terraces. Follow it past the market stalls to the ramp on the right. The same landmarks now line up in the city, at the lookout and in the prologue.',
    note: 'Staged gameplay at full speed · Harbor flyover, city lookout and two prologue excerpts'
  },
  {
    id: 'running-strikes', date: '2026-12-17', version: '2.16.1', category: 'Combat', title: 'From a sprint back to guard', seconds: 15,
    description: 'Watch the Warrior strike on the run with a sword and shield, then an axe. Both hands stay on the longer weapons as the Warrior and Paladin turn through each swing and raise the blade or hammer back to guard.',
    note: 'Staged gameplay at full speed · Warrior and Paladin · Six weapon setups'
  },
  {
    id: 'paired-and-ranged', date: '2026-12-17', version: '2.16.1', category: 'Weapons', title: 'Room for the draw and follow-through', seconds: 15,
    description: 'The Mage’s free arm swings clear of the robe. The Rogue and Necro-Knight roll their blades through each cut, the Ranger reaches back for an arrow and the scythe returns upright after the sweep.',
    note: 'Staged gameplay at full speed · Staff, wand, paired daggers, longbow, scythe and dual runeblades'
  },
  {
    id: 'gear-variants', date: '2026-12-17', version: '2.14.3', category: 'Classes', title: 'Three looks at the same rarity', seconds: 18,
    description: 'Compare the Warrior’s crests and shields, the Mage’s staves and the Ranger’s bows. Each class shows three designs at one rarity. The Ranger also has a fourth Legendary set called Wildwood.',
    note: 'Staged gameplay at full speed · Rare Warrior and Rogue, Epic Mage and Ranger, Legendary Paladin and Necro-Knight'
  },
  {
    id: 'rising-gear', date: '2026-12-17', version: '2.14.3', category: 'Classes', title: 'From work shirt to Legendary plate', seconds: 18,
    description: 'Watch the Warrior, Ranger and Necro-Knight gear up one tier at a time. Plain cloth gives way to leather and iron, then layered guards, crests and weapons tied to each Legendary skill.',
    note: 'Staged gameplay at full speed · Starter, Common, Uncommon, Rare, Epic and Legendary'
  },
  {
    id: 'first-clothes', date: '2026-12-17', version: '2.14.3', category: 'Classes', title: 'What each hero starts with', seconds: 15,
    description: 'All six heroes start bareheaded with two pieces of clothing and a Common weapon. Look for the Mage’s split robe, the Rogue’s worn jerkin and the Ranger’s plain wooden bow.',
    note: 'Staged gameplay at full speed · All six starting outfits'
  },
  {
    id: 'closer-forge', date: '2026-12-17', version: '2.14.3', category: 'Weapons', title: 'Forged edges up close', seconds: 15,
    description: 'Look along Sunhawk’s axe head, the ridges on Final Verdict and the shorter blade of Gravewarden. Lower helmet crowns and overlapping shoulder plates catch the light as the camera turns.',
    note: 'Staged gameplay at full speed · Axe, war hammer, staff, paired daggers, longbow and scythe'
  },
  {
    id: 'thelm-open-harbor', date: '2026-12-17', version: '2.15.0', category: 'World', title: 'Open water at Thelm', seconds: 18,
    description: 'The headland across the harbor mouth is gone. Look out from the pier for a clear view of the sea. The cliff above the quay now runs unbroken where the waterfall used to be, both in town and in the three Eyr illustrations.',
    note: 'Staged gameplay at full speed · Harbor flyover, pier walk and three prologue excerpts'
  },
  {
    id: 'thicker-gold-ring', date: '2026-12-17', version: '2.14.4', category: 'Movement', title: 'A thicker gold ring', seconds: 4,
    description: 'The gold line around your destination is another 25% thicker. The circle keeps the same diameter and follows the ground through tall grass.',
    note: 'Staged gameplay at half speed · A meadow and a close-up on a slope'
  },
  {
    id: 'coastal-foundations', date: '2026-12-17', version: '2.14.2', category: 'World', title: 'Steady ground on the coast', seconds: 4,
    description: 'The west coast lighthouses stand on level headlands. The ground stays flat under nearby cottages, towers and forts, then slopes back down to the sea.',
    note: 'Live title screen at full speed · West coast'
  },
  {
    id: 'raised-title', date: '2026-12-17', version: '2.14.2', category: 'Interface', title: 'A higher Quest title', seconds: 4,
    description: 'The Quest lettering sits 20% higher, leaving more of the road and gate in view as the camera approaches Graymore Keep. The start prompt stays where it was.',
    note: 'Live title screen at full speed · Graymore Keep'
  },
  {
    id: 'upright-grips', date: '2026-12-17', version: '2.14.1', category: 'Weapons', title: 'Back to an upright guard', seconds: 16,
    description: 'The Mage keeps the staff upright between spells. Watch both of the Paladin’s hands follow the hammer through a strike, then see how the Rogue and Ranger bring their weapons back to guard.',
    note: 'Staged gameplay at full speed · Staff, war hammer, paired daggers and longbow'
  },
  {
    id: 'living-stride', date: '2026-12-17', version: '2.14.1', category: 'Movement', title: 'From a walk to a sprint', seconds: 8,
    description: 'As the Rogue picks up speed, the heels lift higher and the arms swing farther. The Warrior steps into a rising backhand, turns through a second cut and settles behind the shield.',
    note: 'Staged gameplay at full speed · Rogue and Warrior'
  },
  {
    id: 'gold-in-the-grass', date: '2026-12-17', version: '2.13.3', category: 'Movement', title: 'Gold in the grass', seconds: 4,
    description: 'The gold movement ring is 20% thicker. Tall grass bends along the rim so you can see where you clicked. The ring follows the slope and slips under your boots as you arrive.',
    note: 'Staged gameplay at half speed · Level ground and a hillside in v2.14.0'
  },
  {
    id: 'hollow-cracks', date: '2026-12-17', version: '2.13.2', category: 'World', title: 'Green cracks in Old Hollow', seconds: 4,
    description: 'At Karatak’s Banishment, the green glow now reaches 20% farther from the center of the crater. Follow the branching cracks up the inner rim as you cross the ash.',
    note: 'Staged gameplay at full speed · Old Hollow'
  },
  {
    id: 'brigand-daggers', date: '2026-12-17', version: '2.13.2', category: 'Combat', title: 'Brigands fight with daggers', seconds: 4,
    description: 'Brigands now close in and stab with paired daggers. They no longer fire projectiles. Move out of reach when you see the dagger pull back.',
    note: 'Staged encounter at full speed · Two dagger attacks'
  },
  {
    id: 'quicker-bites', date: '2026-12-17', version: '2.13.2', category: 'Combat', title: 'Quicker wolf bites', seconds: 4,
    description: 'Wolves and frost wolves snap their jaws faster and bite about every 1.3 seconds at close range, down from 1.9 seconds. Their bite damage and pounce timing are unchanged.',
    note: 'Staged encounter at full speed · Three bites'
  },
  {
    id: 'forged-regalia', date: '2026-12-17', version: '2.13.0', category: 'Classes', title: 'Six classes in full armor', seconds: 15,
    description: 'Look for the Warrior’s silver griffin, the Paladin’s winged helm and the Mage’s feathered hat. The Rogue wears a wrapped hood, the Ranger carries a quiver over a leaf mantle and the Necro-Knight wears a horned skull mask. Sunken Crescent shows the new compact scythe blade.',
    note: 'Staged gameplay at full speed · Six equipped heroes in combat'
  },
  {
    id: 'forged-arsenal', date: '2026-12-17', version: '2.13.0', category: 'Weapons', title: 'From hand axe to Caldera', seconds: 15,
    description: 'See the new weapon shapes across all five rarities. The Warrior pairs a sword or axe with a shield, then swings Caldera. The Paladin, Mage and Necro-Knight follow with a greatsword, a wand and Blood Tithe. Legendary weapons and shields have new names and keep their skill effects.',
    note: 'Staged gameplay at full speed · Six weapon combinations from Common to Legendary'
  },
  {
    id: 'forged-common', date: '2026-12-17', version: '2.13.0', category: 'Classes', title: 'Common gear for every class', seconds: 15,
    description: 'Take a closer look at the first tier of gear. The Paladin carries a wood-handled hammer with an iron beak, the Mage holds a knotwood staff and the Necro-Knight wields a short crescent blade. Each outfit shows a complete Common set, including pieces you find after starting out.',
    note: 'Staged gameplay at full speed · A slow camera orbit around six complete sets'
  },
  {
    id: 'bow-under-quiver', date: '2026-12-17', version: '2.12.2', category: 'Weapons', title: 'Ranger longbows', seconds: 5,
    description: 'The Ranger now carries the longbow under the quiver. Watch the quiver tilt as the bow slides free. Crossbows have been removed. In existing saves they become longbows with the same rarity, upgrades and bonuses.',
    note: 'Staged gameplay at full speed · Rear and side views of the Ranger drawing and stowing a longbow'
  },
  {
    id: 'mirras-market', date: '2026-12-17', version: '2.12.1', category: 'World', title: 'Everyday goods at Mirra’s', seconds: 4,
    description: 'Look for loaves and apples in wicker baskets, grain sacks by the door and rolls of cloth beneath the window. Mirra keeps cheese on the counter and vegetables beside the cauldron. These displays are decorative. Her stock and prices stay the same.',
    note: 'Staged gameplay at full speed · Inside Mirra’s Provisions'
  },
  {
    id: 'fitted-plate', date: '2026-12-17', version: '2.12.0', category: 'World', title: 'Fitted plate at Odo’s', seconds: 3,
    description: 'The suit on Odo’s blue dais now has a tapered breastplate, overlapping shoulder plates and a narrow visor. Look for the separate knee guards and cuffs beneath the gold trim.',
    note: 'Staged gameplay at full speed · Close-up of the armour display'
  },
  {
    id: 'armoury-weapons', date: '2026-12-17', version: '2.12.0', category: 'Weapons', title: 'Armoury weapons', seconds: 14,
    description: 'Carry the armoury’s bright steel, gold fittings and leather grips into battle. All 13 weapon types share the new finish, from the flared blades on the greatswords to the gem settings on staves and wands.',
    note: 'Staged gameplay at full speed · Seven pairs across all six classes'
  },
  {
    id: 'steady-recovery', date: '2026-12-17', version: '2.12.0', category: 'Combat', title: 'Health between fights', seconds: 6,
    description: 'Recover 1% of your maximum health each full second out of combat, indoors or out. Watch the heart climb from 50 to 55 on a hero with 100 maximum health.',
    note: 'Staged gameplay at full speed · Close-up of the health counter'
  },
  {
    id: 'shops-of-andar', date: '2026-12-17', version: '2.12.0', category: 'World', title: 'Inside the shops of Andar', seconds: 12,
    description: 'Find blades by Bram’s glowing forge, shields and jewellery at Odo’s counter, and rows of potions beside Mirra’s copper still. Each merchant has a distinctive interior across all four trading towns.',
    note: 'Staged gameplay at full speed · Smithy, armoury and provisions'
  },
  {
    id: 'back-holsters', date: '2026-12-16', version: '2.11.7', category: 'Weapons', title: 'Back holsters', seconds: 7,
    description: 'Leather straps hold stowed weapons close to your back as you turn and walk. The Ranger’s quiver sits against the coat, with the bow or crossbow clipped to it.',
    note: 'Staged gameplay at full speed · Side and rear views of six weapon styles'
  },
  {
    id: 'charged-attack', date: '2026-12-16', version: '2.11.3', category: 'Combat', title: 'Charged Attack', seconds: 6,
    description: 'Watch the Paladin hit for 100, 100, then 110. The third hit is now called a Charged Attack. Its base power bonus drops from 40% to 10%. You still gain 10 extra resource and trigger your class effect.',
    note: 'Staged encounter at full speed · 100 base power · Random critical hits disabled for this demonstration'
  },
  {
    id: 'wall-thud', date: '2026-12-16', version: '2.11.2', category: 'Audio', title: 'Wall bump', seconds: 4, audio: true, mediaRevision: 33,
    description: 'Walk into a wall or counter and you’ll hear one low electronic thud. Hold forward and it stays quiet until you step away and bump into it again.',
    note: 'Staged gameplay at full speed · Footsteps and impacts with music and ambience off'
  },
  {
    id: 'graymore-great-hall', date: '2026-12-16', version: '2.11.1', category: 'World', title: 'Inside the Great Hall', seconds: 10,
    description: 'The vision and the isometric hall share the same throne room. Follow the blue carpet past the lion banners to the cobwebbed throne. The only windows look out over the hills behind the keep.',
    note: 'Opening vision and staged interior walkthrough at full speed · The door is locked in normal play'
  },
  {
    id: 'graymore-road', date: '2026-12-16', version: '2.11.1', category: 'World', title: 'The road to the council', seconds: 13,
    description: 'Follow the bend from Henry’s farm into the village and climb to Graymore Keep. The hill is 30% taller. At the locked door, Elder Alden explains why the council must be left in peace.',
    note: 'Staged camera views and gameplay at full speed · The Crown Acres'
  },
  {
    id: 'henry-roadside', date: '2026-12-16', version: '2.11.1', category: 'World', title: 'Henry finds you', seconds: 8,
    description: 'The council gathers around a wooden table in the illustrated opening. When Henry finds you, the cottages, shop and well line the road below the keep. Your hand is covered by a brown cloth glove.',
    note: 'Two excerpts from the illustrated opening at full speed'
  },
  {
    id: 'pause-quick-settings', date: '2026-12-16', version: '2.11.1', category: 'Interface', title: 'A shorter pause menu', seconds: 6,
    description: 'Quick Settings now shows just the music switch. The game still runs at up to 60 FPS, with the frame rate limit hidden from the pause menu.',
    note: 'Staged gameplay at full speed · Large text · The Crown Acres'
  },
  {
    id: 'door-hover', date: '2026-12-16', version: '2.10.3', category: 'Interface', title: 'Finding a door', seconds: 6,
    description: 'Point at a door you can enter to see its name, a gold outline around the door and a blue rim on the gauntlet. Move the pointer away and the name disappears until you walk up.',
    note: 'Staged gameplay at full speed · Henry’s farmhouse'
  },
  {
    id: 'frame-rate-limit', date: '2026-12-16', version: '2.10.2', category: 'Interface', title: '60 FPS limit', seconds: 6,
    description: 'Quest now caps rendering at 60 frames per second from launch. Pause to see the limit under Quick Settings. Press F3 during play to check your current frame rate.',
    note: 'Staged gameplay at full speed · The Crown Acres'
  },
  {
    id: 'graymore-roof', date: '2026-12-16', version: '2.10.1', category: 'World', title: 'A clear view of Graymore Keep', seconds: 6,
    description: 'Tall buildings stay intact as they enter the frame. Watch the battlements and flagpole come into view together while the gold outline tracks the hero behind the keep.',
    note: 'Staged gameplay at full speed · The Crown Acres in fog'
  },
  {
    id: 'banishment-clearing', date: '2026-12-16', version: '2.10.0', category: 'World', title: 'The clearing at Karatak’s Banishment', seconds: 6,
    description: 'The forest stops 66.6 metres from the center of the crater in Old Hollow. Look for the glowing cracks through the mist and green smoke from the scarred trunks at the forest edge.',
    note: 'Staged gameplay at full speed · Two views of the impact site'
  },
  {
    id: 'tree-shapes', date: '2026-12-16', version: '2.10.0', category: 'World', title: 'Forked trunks and windswept crowns', seconds: 6,
    description: 'Look for tall, straight trees among shorter ones with low forks and leaning trunks. Each of the six regions now has four tree shapes, with more variation in height and branch spread.',
    note: 'Staged gameplay at full speed · Crown Acres'
  },
  {
    id: 'mossy-boulders', date: '2026-12-16', version: '2.10.0', category: 'World', title: 'Scattered mossy boulders', seconds: 6,
    description: 'The old rows of stones have given way to single boulders with room to walk between them. A warmer olive shade helps the moss stand out against the grass.',
    note: 'Staged gameplay at full speed · Daylight and moonlight'
  },
  {
    id: 'quieter-stow', date: '2026-12-16', version: '2.9.2', category: 'Audio', title: 'Quieter weapon sheathing', seconds: 6, audio: true,
    description: 'Putting a weapon away is 15% quieter. Listen to the sword, paired daggers and longbow in turn. The draw sound stays at its previous level.',
    note: 'Staged at full speed · The wait before sheathing is shortened'
  },
  {
    id: 'softer-chirps', date: '2026-12-16', version: '2.9.1', category: 'Audio', title: 'Softer dialogue chirps', seconds: 8, audio: true,
    description: 'Hear Henry’s line twice, first at the previous level and then 20% quieter. Your dialogue volume setting and text speed stay the same.',
    note: 'Staged conversation · Same chirps played at both levels · Full speed'
  },
  {
    id: 'layered-fire', date: '2026-12-16', version: '2.9.0', category: 'World', title: 'Layers of firelight', seconds: 9,
    description: 'Short flames flicker between glowing coals while taller golden flames break into sharp orange tips. Watch the light rise and fall across the stones, Henry’s floorboards and the snow.',
    note: 'Staged gameplay at full speed · Ashen Hold, Henry’s hearth and the King’s Cairn'
  },
  {
    id: 'ranger-bow', date: '2026-12-16', version: '2.8.1', category: 'Combat', title: 'Ranger longbow and quiver', seconds: 18,
    description: 'Watch the Ranger take an arrow over the shoulder, draw to the cheek and reach back for the next shot. Backpedal to shoot mid-stride. Tumble Vault sets a snare from a standstill or tosses it on the move.',
    note: 'Staged practice · Draw, reload and snares at half speed · Rear view and moving shots at full speed'
  },
  {
    id: 'wind-and-embers', date: '2026-12-16', version: '2.8.0', category: 'World', title: 'Smoke and embers in the wind', seconds: 12,
    description: 'Watch sparks rise above the logs at Ashen Hold, then follow the smoke from Henry’s chimney. At the King’s Cairn, a stronger gust bends the flames and carries the embers across the snow.',
    note: 'Staged gameplay at full speed · Ashen Hold, Henry’s farm and the King’s Cairn'
  },
  {
    id: 'weapon-tone', date: '2026-12-16', version: '2.7.6', category: 'Audio', title: 'Weapon sounds against hide', seconds: 19, audio: true,
    description: 'Listen for the long sweep of the scythe, the quick double cut of paired daggers and the weight of the hammer. Each weapon has a distinct draw and return. Strikes against a wolf land with a muffled thud.',
    note: 'Staged wolf encounters at full speed · Press play for sound · Six weapons'
  },
  {
    id: 'scythe-sweep', date: '2026-12-16', version: '2.7.5', category: 'Combat', title: 'Scythe sweep clearance', seconds: 8,
    description: 'The Necromancer now turns the scythe earlier and carries both hands forward. The long handle sweeps past the elbow and stays clear of the chest as the blade swings through.',
    note: 'Staged practice · Both character models at half speed'
  },
  {
    id: 'longer-scythe-handle', date: '2026-12-16', version: '2.7.4', category: 'Weapons', title: 'Longer scythe handle', seconds: 8,
    description: 'The starter and white-tier scythes have a 12.5% longer wooden shaft. The extra length extends below the lower hand, keeping the same grip and attack reach.',
    note: 'In-game close-up · Staged practice at full speed'
  },
  {
    id: 'common-scythe', date: '2026-12-16', version: '2.7.3', category: 'Weapons', title: 'The common scythe', seconds: 8,
    description: 'The Necromancer’s starter scythe and white-tier drops now have a curved silver blade, an iron skull fitting and a twisted wooden handle. Watch the new scythe turn, then see it in a full sweep.',
    note: 'In-game close-up · Staged practice at full speed'
  },
  {
    id: 'weapon-stow', date: '2026-12-16', version: '2.7.2', category: 'Audio', title: 'Sheathing sounds', seconds: 14, audio: true,
    description: 'Press play to compare drawing and putting away seven weapons. The scythe comes first. Listen for the scrape of the blade, then a wooden knock as the shaft settles into the harness. All 13 weapon forms have their own sound when put away.',
    note: 'Staged practice · Full speed with the idle wait skipped · Sound in the video only · Recorded in v2.7.4'
  },
  {
    id: 'dancing-fire', date: '2026-12-16', version: '2.7.1', category: 'World', title: 'Firelight across Andar', seconds: 8,
    description: 'Sparks lift from the logs in camp and at home. Watch the flames bend inside a shop lantern and the candlelight flicker above Henry’s fireplace.',
    note: 'Staged gameplay at full speed · Camp, market lantern and hearth'
  },
  {
    id: 'cottage-books', date: '2026-12-16', version: '2.7.0', category: 'World', title: 'Stories in the cottages', seconds: 9,
    description: 'Look for “Book inside” at Ninth Lamp and Widow’s Quay. Find Two Cups and A Widow’s Almanac among timber beams, woven rugs and warm stone hearths. Quest clues and ruin books stay where they were.',
    note: 'Staged gameplay at full speed · Henry’s farmhouse and the widow’s cottage'
  },
  {
    id: 'henry-wheat', date: '2026-12-16', version: '2.7.0', category: 'World', title: 'Henry’s wheat farm', seconds: 10,
    description: 'Wake up beside the wheat field with the white-haired farmer from the opening. The houses, shops and well have moved 100 metres southeast. Look for Orren beside the well, then follow the lane past the smithy to the Keep.',
    note: 'Staged gameplay at full speed · Henry, his porch, the market and Orren'
  },
  {
    id: 'wider-melee', date: '2026-12-16', version: '2.6.22', category: 'Combat', title: '15% more room in melee', seconds: 8,
    description: 'Humanoid fighters now aim to keep 2.875 units between you, up from 2.5. They step back when crowded and leave room to dodge a swing.',
    note: 'Staged encounter at full speed · One guard, then two · Player damage disabled for the demonstration'
  },
  {
    id: 'heavy-draw', date: '2026-12-16', version: '2.6.21', category: 'Weapons', title: 'Two-handed axe and hammer draw', seconds: 15,
    description: 'The Warrior and Paladin widen their stance and swing the weapon low beside the hip. The free hand catches the shaft in front, then lets go as the weapon returns to the back.',
    note: 'Staged gameplay · Axe on the left, hammer on the right · Rear and front views at full speed, then half speed'
  },
  {
    id: 'enemy-spacing', date: '2026-12-16', version: '2.6.20', category: 'Combat', title: 'More room in melee', seconds: 8,
    description: 'Humanoid fighters stop farther out and swing from weapon range. Step in and they back up when they have room. Wolves still close in to bite.',
    note: 'Staged encounter at full speed · One guard, then two · Player damage disabled for the demonstration'
  },
  {
    id: 'weapon-draw', date: '2026-12-16', version: '2.6.19', category: 'Audio', title: 'Weapon draw sounds', seconds: 12, audio: true,
    description: 'Press play to hear six weapons drawn and used. Listen for two quick dagger pulls, the weight of the war hammer and the click of the crossbow catch. Each of the 13 weapon forms now has its own draw sound.',
    note: 'Staged practice · Full speed · Sound in the video only'
  },
  {
    id: 'combat-ready', date: '2026-12-16', version: '2.6.18', category: 'Combat', title: 'Relaxed between fights', seconds: 8,
    description: 'Draw your weapon in a quiet area and your hero holds it at their side. The guard comes up when an enemy engages and drops when the fight ends, even with the weapon still drawn.',
    note: 'Staged encounter at full speed · Draw, enemy approach, fight and recovery'
  },
  {
    id: 'sword-tempo', date: '2026-12-16', version: '2.6.17', category: 'Combat', title: '15% less time between swings', seconds: 8,
    description: 'One-handed sword attacks now start 0.85 seconds apart at base speed, down from 1 second. Haste still shortens the interval.',
    note: 'Staged sword practice · Rear view at full speed, then a front angle at half speed'
  },
  {
    id: 'sword-backswing', date: '2026-12-16', version: '2.6.16', category: 'Combat', title: 'A smoother backswing', seconds: 8,
    description: 'After the opening sweep, your hero shifts weight back and turns into the next cut. The elbow bends first, then the blade comes around. The brief pause and hit timing stay the same.',
    note: 'Staged sword practice · Rear view at full speed, then a front angle at half speed'
  },
  {
    id: 'sword-arm', date: '2026-12-16', version: '2.6.15', category: 'Combat', title: 'Smoother second swing', seconds: 8,
    description: 'A short beat after the sweep gives the right arm time to bend. The elbow stays below the hand as the shoulder turns into the next swing.',
    note: 'Staged practice · Rear view at full speed, then a front angle at half speed'
  },
  {
    id: 'sword-flow', date: '2026-12-16', version: '2.6.14', category: 'Combat', title: 'Quicker sword follow-up', seconds: 8,
    description: 'The free arm tucks back in as the first swing ends. Hold attack and the sword lifts straight into the next swing, keeping the same hit timing.',
    note: 'Staged practice · Rear view at full speed, then a front angle at half speed'
  },
  {
    id: 'sword-pair', date: '2026-12-16', version: '2.6.13', category: 'Combat', title: 'One-handed sword combo', seconds: 8,
    description: 'Tap attack for a wide backhand sweep. Hold to carry the blade up into a high return that finishes low. Each swing hits once at your usual attack speed.',
    note: 'Staged practice · Rear view at full speed, then a front angle at half speed'
  },
  {
    id: 'class-grips', date: '2026-12-16', version: '2.6.12', category: 'Weapons', title: 'Steadier grips across all six classes', seconds: 24,
    description: 'Hands stay in place on the grip as heroes draw and put away their weapons. Watch the supporting hand meet the handle and the elbows ease down after release.',
    note: 'Staged gameplay · Half speed · Six pairs of loadouts, starting with the Ranger'
  },
  {
    id: 'grass-footing', date: '2026-12-16', version: '2.6.11', category: 'World', title: 'Grass parts around your boots', seconds: 6, aspect: '4 / 3',
    description: 'The longer grass now presses down under each step and springs back as you pass. Watch the toes and shins as the Ranger picks up speed.',
    note: 'Staged gameplay · Before on the left, after on the right · Full speed, then a half-speed replay'
  },
  {
    id: 'gauntlet', date: '2026-12-16', version: '2.6.10', category: 'Interface', title: '32-bit gauntlet', seconds: 5,
    description: 'The original steel plates and gold cuff are back. Crisp pixel edges and the game’s 32-bit palette carry through to the blue outline over buttons. The fingertip still marks your click.',
    note: 'Staged close-up · In-game cursor textures shown over gameplay and the pause menu'
  },
  {
    id: 'ring-dissolve', date: '2026-12-16', version: '2.6.9', category: 'Interface', title: 'Gold ring fades as it shrinks', seconds: 8,
    description: 'Click to see the white flash turn gold. When you arrive, the circle starts fading as soon as it contracts under your boots.',
    note: 'Staged movement · Full speed, then a quarter-speed replay'
  },
  {
    id: 'melee-idle', date: '2026-12-16', version: '2.6.8', category: 'Combat', title: 'One-handed combat stance', seconds: 13,
    description: 'With a one-handed sword or axe drawn, your hero settles into a low guard, shifting weight onto the front foot and lifting the back heel. Humanoid enemies with the same weapons do it too.',
    note: 'Staged at full speed · Female left, male right · Front and side views with swords, then enemies with axes'
  },
  {
    id: 'longer-grass', date: '2026-12-16', version: '2.6.7', category: 'World', title: '10% longer grass', seconds: 6, aspect: '4 / 3',
    description: 'Grass reaches a little higher on your boots as you cross the Crown Acres. The blades are 10% longer, with the same width and spacing.',
    note: 'Staged walk at full speed · Before on the left, longer grass on the right, then a close-up'
  },
  {
    id: 'warrior-overhand', date: '2026-12-16', version: '2.6.6', category: 'Weapons', title: 'Warrior’s overhand return', seconds: 10,
    description: 'The Warrior holds the one-handed sword lower on the wrap. The hand rises over the shoulder and lowers the sword onto the back before letting go.',
    note: 'Staged in-game footage · Half speed · Rear view, front view and grip close-up'
  },
  {
    id: 'mouse-lock', date: '2026-12-16', version: '2.6.5', category: 'Interface', title: 'Right-click lock-on', seconds: 5,
    description: 'Hold the right mouse button over a foe to lock on. Gold brackets mark your target while you strafe. Release to aim freely. Skill 1 stays on the 1 key.',
    note: 'Staged encounter · Full speed'
  },
  {
    id: 'ring-arrival', date: '2026-12-16', version: '2.6.4', category: 'Interface', title: 'Click flash and arrival fade', seconds: 8,
    description: 'Click to move and the ring flashes white, then settles to gold. It shrinks and fades under your boots when you arrive. Holding the mouse button keeps the ring steady.',
    note: 'Staged movement · Two clicks at full speed, then a quarter-speed close-up'
  },
  {
    id: 'ground-ring', date: '2026-12-16', version: '2.6.3', category: 'Interface', title: 'Gold ring on the ground', seconds: 6,
    description: 'The mouse movement ring follows slopes and passes behind your hero and nearby objects. Its gold line is 10% thicker, with the same diameter.',
    note: 'Staged destinations in the Crown Acres and at Bram’s counter · Full speed'
  },
  {
    id: 'exit-arrows', date: '2026-12-16', version: '2.6.2', category: 'Interface', title: '32-bit exit arrows', seconds: 6,
    description: 'The yellow exit arrow now shares the room’s 32-bit pixel filter. Its tap target stays still as the arrow bobs.',
    note: 'Staged walks to three exits · Full speed, close-up'
  },
  {
    id: 'save-portraits', date: '2026-12-16', version: '2.6.1', category: 'Interface', title: 'Save slot portraits', seconds: 8, aspect: '4 / 3',
    description: 'Find your hero by their face and gear. Each occupied slot shows the look you last saved, including your choice to hide a helmet. Tap the portrait to play.',
    note: 'Staged with six test saves · Menu and close-ups held to compare starter gear and upgraded outfits'
  },
  {
    id: 'hero-slots', date: '2026-12-16', version: '2.6.0', category: 'Interface', title: 'Six hero slots', seconds: 9, aspect: '4 / 3',
    description: 'Keep one hero of each class or use several slots for the same class. In Heroes, choose Delete beside a save. Check the name and slot, then confirm twice. Keep hero cancels at either step.',
    note: 'Staged with test saves · Menu screens held for readability'
  },
  {
    id: 'pixel-lock', date: '2026-12-16', version: '2.5.0', category: 'Interface', title: '32-bit filter always on', seconds: 6,
    description: 'Quest keeps its 32-bit look on desktop and mobile, from the title screen and character portraits to story scenes and combat. Text and controls stay sharp.',
    note: 'Staged gameplay at full speed · Zoomed view of the display settings · Recorded in v2.7.4'
  },
  {
    id: 'wolf-bite', date: '2026-12-16', version: '2.4.1', category: 'Combat', title: 'Wolf bite', seconds: 6,
    description: 'Watch for the shoulder dip and bared teeth. Wolves and frost wolves now snap their jaws shut on impact, then pull their heads back. The same cue tells you when to dodge a pounce.',
    note: 'Staged encounter · Full-speed bite, quarter-speed close-up and full-speed pounce'
  },
  {
    id: 'stamina', date: '2026-12-16', version: '2.4.0', category: 'Movement', title: 'Roll stamina & cooldown', seconds: 8,
    description: 'Each roll costs 40 stamina and starts a 2-second cooldown. Sprinting uses the same bar. If the timer clears and the number turns amber, wait for the bar to reach the gold mark.',
    note: 'Staged low-stamina start · Full speed with the meter and touch button enlarged'
  },
  {
    id: 'cooldown', date: '2026-12-16', version: '2.3.6', category: 'Movement', title: 'Roll cooldown', seconds: 8,
    description: 'Roll once every 2 seconds, even with no stamina. Press again when the countdown clears. Holding Roll or tapping early won’t trigger another dodge.',
    note: 'Earlier version before stamina costs · Two early taps and a second roll at full speed'
  },
  {
    id: 'carry', date: '2026-12-16', version: '2.3.5', category: 'Movement', title: 'Roll follow-through', seconds: 6,
    description: 'Hold forward to roll straight into a run. Let go and the character takes one short step to slow down, covering 28% more ground in total. Turn or attack to cut that step short.',
    note: 'Previous roll above, new roll below · Full speed, then one-third speed and a running example'
  },
  {
    id: 'melee', date: '2026-12-16', version: '2.3.4', category: 'Combat', title: 'Melee weight & trails', seconds: 9,
    description: 'Weapons draw back, accelerate into the hit and pause briefly on contact. A fading trail follows the blade through the rest of the swing.',
    note: 'Staged sparring · Sword, hammer, paired daggers and scythe · Recorded in v2.7.4'
  },
  {
    id: 'momentum', date: '2026-12-16', version: '2.3.3', category: 'Movement', title: 'Roll momentum', seconds: 5,
    description: 'The roll now takes 0.46 seconds, up from 0.32. You push off, pick up speed and ease into the landing. Distance, cooldown and the first 0.32 seconds of protection stay the same.',
    note: 'Full speed, then a replay at one-third speed · Recorded in v2.7.4'
  },
  {
    id: 'roll', date: '2026-12-16', version: '2.3.2', category: 'Movement', title: 'Dust trail', seconds: 5,
    description: 'A few small puffs kick up behind you as you roll across dry ground. They fade as you stand up.',
    note: 'Full speed, then quarter speed · Recorded in v2.7.4'
  },
  {
    id: 'landing', date: '2026-12-16', version: '2.3.1', category: 'Movement', title: 'Roll & landing', seconds: 5,
    description: 'The character tucks into the roll and unfolds into a lower landing. The cloak and weapon stay closer to the body.',
    note: 'Earlier roll timing · Side-by-side comparison'
  },
  {
    id: 'pack', date: '2026-12-16', version: '2.3.0', category: 'Combat', title: 'Pack tactics & retreat', seconds: 9,
    description: 'Enemies coordinate their attacks and approach from different angles. Below 5% health they try to escape. Watch the wounded wolf break away.',
    note: 'Staged encounter · Wolf, brigand and bone knight'
  },
  {
    id: 'finishers', date: '2026-12-16', version: '2.2.0', category: 'Combat', title: 'Dodge counters & Charged Attacks', seconds: 6,
    description: 'Land three basic hits to trigger a Charged Attack, or dodge just before impact to ready one immediately. This earlier build called them finishers.',
    note: 'Staged encounter · Full speed · Recorded in v2.7.4'
  }
]
const classes = [
  ['warrior','Warrior','Thunderous Roar · Avatar of Slaughter · Unstoppable Gale'],
  ['paladin','Paladin','Hammer of Wrath · Phalanx Charge · Archangel’s Ascent'],
  ['mage','Mage','Meteor · Frost Nova · Blizzard'],
  ['rogue','Rogue','Fan of Knives · Shadowstep · Dance of Blades'],
  ['ranger','Ranger','Lightning Rod Arrow · Rain of Arrows · Avatar of the Tempest'],
  ['necro','Necro-Knight','Sanguine Guillotine · Death Grip · Lich Ascendant / Bone Golem']
].map(([id,title,description])=>({
  id,title,description,category:'Classes',version:'2.7.4',date:'2026-12-16',seconds:6,
  note:'Staged class showcase · Full speed · 32-bit gameplay'
}))
