/* ============================================================
   YOUR QUESTIONS - edit this file in Notepad, save it, then
   refresh the game in your browser.

   MULTIPLE CHOICE (exactly 4 options; the game shuffles them):
     { type: "choice",
       q: "The question?",
       options: ["Option A", "Option B", "Option C", "Option D"],
       answer: "Option B" },          <- must match one option exactly

   TYPED ANSWER:
     { type: "typed",
       q: "The question?",
       answer: "main answer",         <- this is what the game shows
       accept: ["another way to say it"],     <- optional
       notTypos: ["real word that is close"] }, <- optional

   Capitals and punctuation never matter, and small typos are
   allowed. "notTypos" is for real words that are nearly the
   answer but wrong, such as "stigma" for "sigma".

   RULES
   - Keep the comma after every } and quotes around all text.
   - To use a " inside text, write \" instead.
   - Keep at least 15 questions, with some of each type.
   - "source" is only a note of where the fact was checked.
     The game ignores it, so you can leave it out.
   ============================================================ */

window.QUESTIONS = [

  /* ---------- TYPED ---------- */

  { type: "typed", q: "Finish the phrase: \"What the ___?\"",
    answer: "sigma", accept: ["what the sigma", "erm what the sigma"],
    notTypos: ["stigma", "sigmoid", "magma", "enigma"],
    source: "https://knowyourmeme.com/memes/erm-what-the-sigma" },

  { type: "typed", q: "Finish the meme: \"Six ___\"",
    answer: "seven", accept: ["7", "six seven", "67", "6 7"],
    notTypos: ["even", "sever", "severn", "eleven", "seventy"],
    source: "https://www.cbsnews.com/news/dictionary-67-2025-word-of-the-year-meaning" },

  { type: "typed", q: "Which number was Dictionary.com's 2025 Word of the Year?",
    answer: "67", accept: ["6 7", "six seven", "sixty seven"],
    source: "https://www.smithsonianmag.com/smart-news/the-term-67-is-impossible-to-define-it-just-became-dictionary-coms-word-of-the-year-for-2025-180987650/" },

  { type: "typed", q: "Finish the name of the web series: \"Skibidi ___\"",
    answer: "toilet", accept: ["toilets", "skibidi toilet"],
    notTypos: ["toiled", "toiler"],
    source: "https://en.wikipedia.org/wiki/Skibidi_Toilet" },

  { type: "typed", q: "Your friend steals one of your fries. That's the ___ tax.",
    answer: "Fanum", accept: ["fanum tax"],
    notTypos: ["fan", "fandom", "panem"],
    source: "https://www.merriam-webster.com/slang/fanum-tax" },

  { type: "typed", q: "Oxford says \"rizz\" is short for which word?",
    answer: "charisma", notTypos: ["charismatic", "chrism"],
    source: "https://corp.oup.com/news/rizz-crowned-oxford-word-of-the-year-2023/" },

  { type: "typed", q: "What was Oxford's Word of the Year for 2024? (two words)",
    answer: "brain rot", accept: ["brainrot"],
    notTypos: ["brain rat", "brain dot", "brain root", "brain robot"],
    source: "https://corp.oup.com/news/brain-rot-named-oxford-word-of-the-year-2024/" },

  { type: "typed", q: "Finish the meme about weird stuff: \"Only in ___\"",
    answer: "Ohio", accept: ["only in ohio"],
    source: "https://en.wikipedia.org/wiki/Ohio_(meme)" },

  { type: "typed", q: "What color was the Grimace Shake?",
    answer: "purple", notTypos: ["purpose", "people", "purge"],
    source: "https://en.wikipedia.org/wiki/Grimace_Shake" },

  { type: "typed", q: "What animal is Tralalero Tralala?",
    answer: "shark", accept: ["a shark", "sharks"],
    notTypos: ["sharp", "share", "shank", "spark", "stark", "snark", "shack", "hark"],
    source: "https://knowyourmeme.com/memes/italian-brainrot-ai-italian-animals" },

  { type: "typed", q: "Ballerina Cappuccina's head is a cup of what?",
    answer: "cappuccino", accept: ["coffee"], notTypos: ["toffee"],
    source: "https://dailydot.com/memes/ballerina-cappuccina-meme-italian-brainrot/" },

  { type: "typed", q: "Finish the catchphrase: \"Very ___, very mindful\"",
    answer: "demure", accept: ["very demure"],
    notTypos: ["demur", "demurs", "demurer", "mature", "demise"],
    source: "https://www.npr.org/2024/11/26/nx-s1-5206433/demure-word-of-the-year-jools-lebron" },

  { type: "typed", q: "\"Imagine if ___ got a low taper fade\"",
    answer: "Ninja", notTypos: ["ninjas", "nina"],
    source: "https://knowyourmeme.com/memes/imagine-if-ninja-got-a-low-taper-fade" },

  { type: "typed", q: "Plug your nose and wave your other arm. That's the ___ dance.",
    answer: "scuba", accept: ["scuba dance", "scuba juke"],
    notTypos: ["cuba", "scub", "scab", "tuba"],
    source: "https://knowyourmeme.com/memes/scuba-dance" },

  { type: "typed", q: "\"Delulu\" is slang for which longer word?",
    answer: "delusional", notTypos: ["delusion", "delusions", "illusional"],
    source: "https://www.merriam-webster.com/slang/delulu" },

  { type: "typed", q: "The meme dog in a grey sweater: \"I'm just a ___ guy\"",
    answer: "chill", accept: ["chill guy"],
    notTypos: ["child", "chili", "chilli", "chilly", "chills", "hill", "chin", "shill"],
    source: "https://en.wikipedia.org/wiki/Chill_Guy" },

  { type: "typed", q: "What animal is the viral zoo star Moo Deng?",
    answer: "hippo", accept: ["pygmy hippo", "hippopotamus", "pygmy hippopotamus", "baby hippo", "hippos"],
    notTypos: ["hippy", "hippie", "hip"],
    source: "https://www.npr.org/2025/07/10/g-s1-77090/thousands-celebrate-baby-hippo-moo-dengs-first-birthday-at-a-thailand-zoo" },

  { type: "typed", q: "Finish the Minecraft movie line: \"Chicken ___!\"",
    answer: "jockey", accept: ["chicken jockey"],
    notTypos: ["hockey", "jockeyed", "joker", "nugget"],
    source: "https://www.nme.com/news/film/minecraft-movie-chicken-jockey-viral-meme-scene-3852482" },

  { type: "typed", q: "The pig-headed man is calling you! \"John ___ is calling\"",
    answer: "Pork", accept: ["john pork"],
    source: "https://knowyourmeme.com/memes/people/john-pork-john-pork-is-calling" },

  { type: "typed", q: "Who got blamed for killing John Pork? \"Tim ___\"",
    answer: "Cheese", accept: ["tim cheese"], notTypos: ["cheesy", "chess", "cheers"],
    source: "https://knowyourmeme.com/memes/tim-cheese" },

  { type: "typed", q: "In Among Us, which 3-letter word means someone seems guilty?",
    answer: "sus", accept: ["suspicious"],
    source: "https://knowyourmeme.com/memes/sus-among-us" },

  { type: "typed", q: "Someone says \"69\". What one word does the internet reply?",
    answer: "nice", accept: ["noice"],
    source: "https://melmagazine.com/en-us/story/69-memes-nice-meme-history" },

  { type: "typed", q: "Finish the meme: \"1, 2, 3, ___ 'em!\"",
    answer: "release", accept: ["release em", "release them"],
    notTypos: ["released", "releases", "relate", "relapse"],
    source: "https://knowyourmeme.com/memes/funeral-stud-1-2-3-release-em-lord-i-got-some-things-i-need-to-say" },

  { type: "typed", q: "Finish the meme: \"You ladies ___?\"",
    answer: "alright", accept: ["all right", "you ladies alright", "are you ladies alright"],
    notTypos: ["already", "bright"],
    source: "https://knowyourmeme.com/memes/you-ladies-alright-omar-the-basketball-referee-catching-ball" },

  { type: "typed", q: "Finish the Costco Guys song: \"We Bring the ___\"",
    answer: "boom", accept: ["we bring the boom"],
    source: "https://knowyourmeme.com/memes/people/aj-and-big-justice" },

  { type: "typed", q: "What does NPC stand for?",
    answer: "non-player character", accept: ["non-playable character", "non-playing character"],
    source: "https://www.bustle.com/life/what-does-npc-mean-tiktok-slang-term" },

  { type: "typed", q: "What did Kanye West legally change his name to? (2 letters)",
    answer: "Ye", source: "https://www.npr.org/2021/10/19/1047263374/kanye-west-name-change-ye" },

  { type: "typed", q: "Finish Kanye's famous line: \"Imma let you ___\"",
    answer: "finish", accept: ["imma let you finish"], notTypos: ["finished"],
    source: "https://knowyourmeme.com/memes/kanye-interrupts-imma-let-you-finish" },

  { type: "typed", q: "What 4-letter word means someone who does way too much for their crush?",
    answer: "simp", accept: ["simping"],
    source: "https://www.merriam-webster.com/slang/simp" },

  /* ---------- MULTIPLE CHOICE ---------- */

  { type: "choice", q: "What year did the first Skibidi Toilet episode come out?",
    options: ["2019", "2021", "2023", "2025"], answer: "2023",
    source: "https://en.wikipedia.org/wiki/Skibidi_Toilet" },

  { type: "choice", q: "Which YouTube channel made Skibidi Toilet?",
    options: ["DaFuq!?Boom!", "MrBeast", "Dude Perfect", "CoryxKenshin"], answer: "DaFuq!?Boom!",
    source: "https://www.dexerto.com/entertainment/dafuqboom-skibidi-toilet-interview-2194741" },

  { type: "choice", q: "What program was used to animate Skibidi Toilet?",
    options: ["Source Filmmaker", "Roblox Studio", "Microsoft Paint", "Adobe Flash"], answer: "Source Filmmaker",
    source: "https://en.wikipedia.org/wiki/Skibidi_Toilet" },

  { type: "choice", q: "What do the Alliance fighters in Skibidi Toilet have for heads?",
    options: ["Cameras, speakers and TVs", "Sinks and bathtubs", "Phones and laptops", "Traffic lights"],
    answer: "Cameras, speakers and TVs",
    source: "https://toybook.com/skibidi-toilet-feature/" },

  { type: "choice", q: "Which of these is NOT a Skibidi Toilet Titan?",
    options: ["Titan Toaster Man", "Titan Cameraman", "Titan Speakerman", "Titan TV Man"], answer: "Titan Toaster Man",
    source: "https://skibidi-toilet.fandom.com/wiki/Factions" },

  { type: "choice", q: "Which rapper's song kicked off the \"6-7\" meme?",
    options: ["Skrilla", "Drake", "Travis Scott", "Lil Nas X"], answer: "Skrilla",
    source: "https://www.cbsnews.com/news/dictionary-67-2025-word-of-the-year-meaning" },

  { type: "choice", q: "Which 6-foot-7 NBA player is tied to the \"6-7\" meme?",
    options: ["LaMelo Ball", "Stephen Curry", "Victor Wembanyama", "Shaquille O'Neal"], answer: "LaMelo Ball",
    source: "https://abc7.com/post/dictionary-reveals-67-is-2025-word-year/18086476/" },

  { type: "choice", q: "What is the \"six seven\" hand move?",
    options: ["Palms up, hands going up and down", "Two thumbs up", "Covering your eyes", "Clapping over your head"],
    answer: "Palms up, hands going up and down",
    source: "https://www.yahoo.com/news/articles/dictionary-com-declares-6-7-140012904.html" },

  { type: "choice", q: "What gets taken when you pay the \"fanum tax\"?",
    options: ["Your food", "Your phone", "Your shoes", "Your homework"], answer: "Your food",
    source: "https://www.merriam-webster.com/slang/fanum-tax" },

  { type: "choice", q: "Which streamer famously kept getting \"taxed\" by Fanum?",
    options: ["Kai Cenat", "Ninja", "Pokimane", "Markiplier"], answer: "Kai Cenat",
    source: "https://knowyourmeme.com/memes/fanum-tax" },

  { type: "choice", q: "Fanum is in the group AMP. What does AMP stand for?",
    options: ["Any Means Possible", "All My People", "Always Making Pizza", "Aura Max Players"], answer: "Any Means Possible",
    source: "https://www.complex.com/pop-culture/a/insanulahmed/fanum-tax-meaning-explained" },

  { type: "choice", q: "In the scuba dance, what does one hand do?",
    options: ["Plugs your nose", "Covers your ears", "Pats your head", "Holds your foot"], answer: "Plugs your nose",
    source: "https://knowyourmeme.com/memes/scuba-dance" },

  { type: "choice", q: "What is the scuba dance song called?",
    options: ["Scuba Juke", "Baby Shark", "Under the Sea", "Snorkel Shuffle"], answer: "Scuba Juke",
    source: "https://knowyourmeme.com/memes/scuba-dance" },

  { type: "choice", q: "Which athletes used the scuba dance to celebrate in late 2025?",
    options: ["NFL players", "Chess grandmasters", "Olympic divers", "Pro golfers"], answer: "NFL players",
    source: "https://trending.knowyourmeme.com/editorials/guides/what-is-the-scuba-dance-and-where-did-it-come-from-the-viral-tiktok-dance-trend-explained" },

  { type: "choice", q: "Bombardiro Crocodilo is a crocodile mixed with a...",
    options: ["Bomber plane", "Toilet", "Banana", "Skateboard"], answer: "Bomber plane",
    source: "https://knowyourmeme.com/memes/italian-brainrot-ai-italian-animals" },

  { type: "choice", q: "Lirili Larila is an elephant mixed with a...",
    options: ["Cactus", "Submarine", "Pizza", "Coffee cup"], answer: "Cactus",
    source: "https://knowyourmeme.com/editorials/guides/what-are-the-italian-brainrot-animals-the-ai-memes-like-bombardiro-crocodilo-taking-over-tiktok-explained" },

  { type: "choice", q: "What does Tralalero Tralala wear?",
    options: ["Nike sneakers", "A cowboy hat", "A tuxedo", "Roller skates"], answer: "Nike sneakers",
    source: "https://www.wikiwand.com/en/articles/Italian_brainrot" },

  { type: "choice", q: "Chimpanzini Bananini is a chimp inside a...",
    options: ["Banana", "Coconut", "Pineapple", "Watermelon"], answer: "Banana",
    source: "https://www.scarymommy.com/parenting/what-is-italian-brainrot-why-are-your-kids-obsessed-with-it" },

  { type: "choice", q: "What does Tung Tung Tung Sahur (Triple T) carry?",
    options: ["A baseball bat", "A chainsaw", "A frying pan", "A guitar"], answer: "A baseball bat",
    source: "https://knowyourmeme.com/memes/tung-tung-tung-sahur" },

  { type: "choice", q: "What is \"sahur\"?",
    options: ["A meal before dawn in Ramadan", "A type of dance", "A Roblox game", "A brand of shoes"],
    answer: "A meal before dawn in Ramadan",
    source: "https://www.dictionary.com/browse/tung-tung-tung-sahur" },

  { type: "choice", q: "What sound does \"tung tung tung\" copy?",
    options: ["A drum", "A doorbell", "A car horn", "A cat"], answer: "A drum",
    source: "https://www.dictionary.com/browse/tung-tung-tung-sahur" },

  { type: "choice", q: "Which country's TikTok did Triple T come from?",
    options: ["Indonesia", "Italy", "Canada", "Brazil"], answer: "Indonesia",
    source: "https://dailydot.com/memes/tung-tung-tung-sahur-meme-explained/" },

  { type: "choice", q: "Which word was Oxford's Word of the Year for 2023?",
    options: ["Rizz", "Skibidi", "Yeet", "Gyatt"], answer: "Rizz",
    source: "https://corp.oup.com/news/rizz-crowned-oxford-word-of-the-year-2023/" },

  { type: "choice", q: "When you're \"mewing\", where does your tongue go?",
    options: ["On the roof of your mouth", "Out to one side", "Between your teeth", "Touching your nose"],
    answer: "On the roof of your mouth",
    source: "https://www.nbcnewyork.com/news/national-international/why-are-teens-mewing-and-what-is-the-trend-all-about/5194295/" },

  { type: "choice", q: "Where was the viral \"aura farming\" kid dancing?",
    options: ["On the front of a racing boat", "On a school bus", "On a rooftop", "On a horse"],
    answer: "On the front of a racing boat",
    source: "https://en.wikipedia.org/wiki/Aura_farming" },

  { type: "choice", q: "Which restaurant sold the Grimace Shake?",
    options: ["McDonald's", "Burger King", "Wendy's", "KFC"], answer: "McDonald's",
    source: "https://en.wikipedia.org/wiki/Grimace_Shake" },

  { type: "choice", q: "Steal a Brainrot broke player records on which platform?",
    options: ["Roblox", "Wii Sports", "Among Us", "Pokemon GO"], answer: "Roblox",
    source: "https://en.wikipedia.org/wiki/Steal_a_Brainrot" },

  { type: "choice", q: "Which actor shouts \"Chicken jockey!\" in A Minecraft Movie?",
    options: ["Jack Black", "Tom Holland", "John Cena", "Chris Pratt"], answer: "Jack Black",
    source: "https://www.nme.com/news/film/minecraft-movie-chicken-jockey-viral-meme-scene-3852482" },

  { type: "choice", q: "Which company sells Labubu dolls in blind boxes?",
    options: ["Pop Mart", "LEGO", "Hasbro", "Build-A-Bear"], answer: "Pop Mart",
    source: "https://en.wikipedia.org/wiki/Labubu" },

  { type: "choice", q: "The \"Erm, what the sigma?\" voice sounds like which character?",
    options: ["Squidward", "Shrek", "Mickey Mouse", "Pikachu"], answer: "Squidward",
    source: "https://knowyourmeme.com/memes/erm-what-the-sigma" },

  { type: "choice", q: "What kind of head does John Pork have?",
    options: ["A pig's", "A duck's", "A goat's", "A frog's"], answer: "A pig's",
    source: "https://knowyourmeme.com/memes/people/john-pork-john-pork-is-calling" },

  { type: "choice", q: "If something is \"so Ohio\", it is...",
    options: ["Weird", "Expensive", "Delicious", "Brand new"], answer: "Weird",
    source: "https://en.wikipedia.org/wiki/Ohio_(meme)" },

  { type: "choice", q: "How do Impostors sneak around in Among Us?",
    options: ["Through vents", "On skateboards", "With jetpacks", "In submarines"], answer: "Through vents",
    source: "https://inverse.com/gaming/among-us-visual-dictionary-sus-marinate-afk/amp" },

  { type: "choice", q: "Who is Ballerina Cappuccina's love interest?",
    options: ["Cappuccino Assassino", "Bombardiro Crocodilo", "Lirili Larila", "Brr Brr Patapim"],
    answer: "Cappuccino Assassino",
    source: "https://dailydot.com/memes/ballerina-cappuccina-meme-italian-brainrot/" },

  { type: "choice", q: "In the \"release 'em\" video, what gets let go?",
    options: ["Balloons", "Pigeons", "Dogs", "Fireworks"], answer: "Balloons",
    source: "https://knowyourmeme.com/memes/funeral-stud-1-2-3-release-em-lord-i-got-some-things-i-need-to-say" },

  { type: "choice", q: "What was the \"You ladies alright?\" guy's job in the video?",
    options: ["Basketball referee", "Waiter", "Bus driver", "Lifeguard"], answer: "Basketball referee",
    source: "https://knowyourmeme.com/memes/you-ladies-alright-omar-the-basketball-referee-catching-ball" },

  { type: "choice", q: "What did people do in Grimace Shake videos after a sip?",
    options: ["Pretended it took them out", "Did a backflip", "Sang opera", "Turned into Ronald McDonald"],
    answer: "Pretended it took them out",
    source: "https://en.wikipedia.org/wiki/Grimace_Shake" },

  { type: "choice", q: "What does \"mogging\" someone mean?",
    options: ["Looking way better than them", "Copying their homework", "Blocking them online", "Buying them lunch"],
    answer: "Looking way better than them",
    source: "https://www.merriam-webster.com/slang/mog" },

  { type: "choice", q: "Which part of your face is mewing meant to improve?",
    options: ["Jawline", "Ears", "Eyebrows", "Forehead"], answer: "Jawline",
    source: "https://www.nbcnewyork.com/news/national-international/why-are-teens-mewing-and-what-is-the-trend-all-about/5194295/" },

  { type: "choice", q: "What is \"looksmaxxing\"?",
    options: ["Trying to look as good as possible", "Staring contests", "Turning screen brightness up", "Watching two shows at once"],
    answer: "Trying to look as good as possible",
    source: "https://en.wikipedia.org/wiki/Looksmaxxing" },

  { type: "choice", q: "Who did Kanye interrupt on stage at the 2009 VMAs?",
    options: ["Taylor Swift", "Rihanna", "Lady Gaga", "Justin Bieber"], answer: "Taylor Swift",
    source: "https://knowyourmeme.com/memes/kanye-interrupts-imma-let-you-finish" },

  { type: "choice", q: "How do the Costco Guys rate things?",
    options: ["Boom or doom", "Hot or not", "Smash or pass", "Yum or yuck"], answer: "Boom or doom",
    source: "https://knowyourmeme.com/memes/people/aj-and-big-justice" },

  { type: "choice", q: "What is the name of Costco Guy A.J.'s son?",
    options: ["Big Justice", "Little Liberty", "Baby Gronk", "Lil Costco"], answer: "Big Justice",
    source: "https://www.wikiwand.com/en/articles/Big_Justice" },

  { type: "choice", q: "Which kid joined the Costco Guys in 2024?",
    options: ["The Rizzler", "Baby Gronk", "The 67 Kid", "The Boat Kid"], answer: "The Rizzler",
    source: "https://dailydot.com/memes/who-is-the-rizzler/" },

  { type: "choice", q: "Which NPC streamer said \"Ice cream so good\"?",
    options: ["PinkyDoll", "Pokimane", "Addison Rae", "Charli D'Amelio"], answer: "PinkyDoll",
    source: "https://www.nbcnews.com/pop-culture/viral/pinkydoll-ice-cream-so-good-npc-streaming-tiktok-rcna95188" },

  { type: "choice", q: "Which streamer is credited with spreading the word \"huzz\"?",
    options: ["Kai Cenat", "Ninja", "Markiplier", "Dream"], answer: "Kai Cenat",
    source: "https://knowyourmeme.com/memes/huzz-slang" },

  { type: "choice", q: "Which streamer is credited with starting \"gyat\"?",
    options: ["YourRAGE", "Jacksepticeye", "DanTDM", "Dream"], answer: "YourRAGE",
    source: "https://www.dictionary.com/e/slang/gyatt/" },

  { type: "choice", q: "If someone calls you \"fine shyt\", they think you're...",
    options: ["Attractive", "Annoying", "Sleepy", "Bad at games"], answer: "Attractive",
    source: "https://knowyourmeme.com/memes/fine-shyt" },

  { type: "choice", q: "What does \"glazing\" someone mean?",
    options: ["Praising them too much", "Ignoring them", "Beating them at a game", "Giving them donuts"],
    answer: "Praising them too much",
    source: "https://www.merriam-webster.com/slang/glaze" },

  { type: "choice", q: "What does it mean to \"crash out\"?",
    options: ["Lose control and freak out", "Win easily", "Tell a joke", "Go shopping"],
    answer: "Lose control and freak out",
    source: "https://merriam-webster.com/slang/crash-out" }

];
