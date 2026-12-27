// The people (and animals) in the house: how they look, sound, and what they say
// when live conversation is off.

const eyes = (x1, x2, y, r = 8) => `
  <g class="eyes" style="transform-origin:150px ${y}px">
    ${[x1, x2].map((x) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.25}" fill="#2b2233"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.5}" r="${r * 0.36}" fill="#fff"/>`).join("")}
  </g>`;

const mouth = (y, w = 18, line = "#5b2a2a") => `
  <path class="smile" d="M${150 - w} ${y} Q150 ${y + w} ${150 + w} ${y}" fill="none" stroke="${line}" stroke-width="5" stroke-linecap="round"/>
  <g class="open" style="transform-origin:150px ${y}px">
    <path d="M${150 - w} ${y - 2} Q150 ${y - 6} ${150 + w} ${y - 2} Q${150 + w * 0.8} ${y + w * 1.35} 150 ${y + w * 1.35} Q${150 - w * 0.8} ${y + w * 1.35} ${150 - w} ${y - 2}Z" fill="#6d2430"/>
    <ellipse cx="150" cy="${y + w * 0.95}" rx="${w * 0.5}" ry="${w * 0.32}" fill="#ee8089"/>
  </g>`;

const cheeks = (x1, x2, y, c = "#f0917f") => `<circle cx="${x1}" cy="${y}" r="11" fill="${c}" opacity=".5"/><circle cx="${x2}" cy="${y}" r="11" fill="${c}" opacity=".5"/>`;

const ART = {
  santa: `
    <path d="M38 340 Q40 232 150 222 Q260 232 262 340Z" fill="#cf3a35"/>
    <rect x="137" y="230" width="26" height="110" fill="#fff6ea"/>
    <rect x="42" y="300" width="216" height="22" fill="#33262b"/><rect x="130" y="294" width="40" height="34" rx="6" fill="none" stroke="#f2c14b" stroke-width="8"/>
    <circle cx="150" cy="142" r="64" fill="#f8cfae"/>
    <path d="M84 132 Q70 200 104 222 Q122 262 150 262 Q178 262 196 222 Q230 200 216 132 Q208 164 180 162 Q150 156 120 162 Q92 164 84 132Z" fill="#fff6ea"/>
    ${cheeks(108, 192, 150)}
    ${mouth(186, 15)}
    <path d="M150 164 Q132 150 112 166 Q104 178 92 176 Q112 194 136 184 Q148 178 150 170 Q152 178 164 184 Q188 194 208 176 Q196 178 188 166 Q168 150 150 164Z" fill="#fff" stroke="#eadfd0" stroke-width="2"/>
    <circle cx="150" cy="152" r="12" fill="#ec9a80"/>
    ${eyes(126, 174, 128)}
    <path d="M112 112 Q124 103 137 111M163 111 Q176 103 188 112" fill="none" stroke="#fff6ea" stroke-width="8" stroke-linecap="round"/>
    <path d="M86 100 Q92 22 168 18 Q226 22 246 92 Q222 66 200 70 Q214 84 214 100Z" fill="#cf3a35"/>
    <rect x="74" y="84" width="152" height="26" rx="13" fill="#fff6ea"/><circle cx="246" cy="98" r="17" fill="#fff6ea"/>`,

  pip: `
    <rect x="130" y="196" width="40" height="46" fill="#bd7d54"/>
    <path d="M62 340 Q64 240 150 226 Q236 240 238 340Z" fill="#2f8f5b"/>
    <path d="M92 236 L110 268 L130 240 L150 274 L170 240 L190 268 L208 236 Q150 206 92 236Z" fill="#f2c14b"/>
    <path d="M94 128 Q52 96 34 104 Q48 152 96 160ZM206 128 Q248 96 266 104 Q252 152 204 160Z" fill="#c98658"/>
    <path d="M86 130 Q62 114 52 115 Q62 140 90 149ZM214 130 Q238 114 248 115 Q238 140 210 149Z" fill="#a9673f"/>
    <circle cx="150" cy="146" r="64" fill="#d6966a"/>
    <path d="M88 126 Q96 96 150 98 Q204 96 212 126 Q196 112 182 124 Q168 108 150 124 Q132 108 118 124 Q104 112 88 126Z" fill="#3b2420"/>
    ${cheeks(106, 194, 166, "#d9604f")}
    ${eyes(126, 174, 146, 9)}
    <ellipse cx="150" cy="163" rx="7" ry="6" fill="#b06a44"/>
    ${mouth(180, 17)}
    <path d="M84 106 Q104 40 196 14 Q190 58 216 106 Q150 84 84 106Z" fill="#2f8f5b"/>
    <path d="M78 104 Q150 76 222 104 L220 122 Q150 94 80 122Z" fill="#d8453d"/>
    <circle cx="198" cy="18" r="14" fill="#f2c14b"/><path d="M192 21h12" stroke="#8a6414" stroke-width="3" stroke-linecap="round"/>`,

  snowy: `
    <circle cx="150" cy="306" r="98" fill="#f4f9fd"/><path d="M58 340 Q48 270 92 232 Q70 300 104 340Z" fill="#d5e4f0"/>
    <circle cx="150" cy="284" r="7" fill="#37323f"/><circle cx="150" cy="316" r="7" fill="#37323f"/>
    <circle cx="150" cy="148" r="72" fill="#fbfdff"/><path d="M84 176 Q72 130 100 98 Q90 150 122 212 Q98 204 84 176Z" fill="#d9e7f2"/>
    ${cheeks(102, 198, 168, "#f2a3a8")}
    ${eyes(124, 176, 138, 9)}
    ${mouth(184, 18, "#37323f")}
    <path d="M146 150 Q200 154 222 170 Q180 174 146 168Z" fill="#ef8733"/><path d="M168 154v8M188 158v7" stroke="#c9641b" stroke-width="3" stroke-linecap="round"/>
    <path d="M86 208 Q150 240 214 208 L220 232 Q150 264 80 232Z" fill="#7a4fa3"/><path d="M182 238 L212 232 L222 300 L194 304Z" fill="#7a4fa3"/><path d="M196 262l19-4M199 282l20-4" stroke="#f2c14b" stroke-width="6"/>
    <rect x="100" y="18" width="100" height="66" rx="8" fill="#3a3350"/><rect x="100" y="62" width="100" height="16" fill="#d8453d"/><rect x="74" y="78" width="152" height="15" rx="7.5" fill="#3a3350"/>`,

  jingle: `
    <g fill="none" stroke="#7c5436" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M116 88 Q98 58 104 18M103 54 Q78 48 68 24M182 88 Q202 58 196 18M197 54 Q222 48 232 24"/></g>
    <path d="M72 340 Q74 244 150 232 Q226 244 228 340Z" fill="#a8703f"/><path d="M116 340 Q118 272 150 268 Q182 272 184 340Z" fill="#ecd2ab"/>
    <path d="M98 112 Q50 92 36 118 Q58 148 100 140ZM202 112 Q250 92 264 118 Q242 148 200 140Z" fill="#a8703f"/><path d="M88 118 Q62 108 53 118 Q66 133 90 131ZM212 118 Q238 108 247 118 Q234 133 210 131Z" fill="#f0b9a0"/>
    <path d="M90 134 Q90 78 150 78 Q210 78 210 134 Q210 214 150 218 Q90 214 90 134Z" fill="#b57b47"/>
    <ellipse cx="150" cy="180" rx="50" ry="42" fill="#ecd2ab"/>
    ${eyes(124, 176, 128, 9)}
    <ellipse cx="150" cy="158" rx="17" ry="12" fill="#4a2e22"/><ellipse cx="144" cy="154" rx="5" ry="3" fill="#8a6350"/>
    ${mouth(184, 16)}
    <path d="M94 218 Q150 250 206 218 L210 238 Q150 272 90 238Z" fill="#cf3a35"/><circle cx="150" cy="262" r="15" fill="#f2c14b"/><path d="M143 265h14" stroke="#8a6414" stroke-width="4" stroke-linecap="round"/>`,

  dot: `
    <path d="M96 62 L112 22 L132 54 L150 10 L168 54 L188 22 L204 62Z" fill="#f2a33c" stroke="#f2a33c" stroke-width="8" stroke-linejoin="round"/>
    <rect x="104" y="200" width="92" height="60" fill="#57ab6b"/><path d="M66 340 Q66 236 150 226 Q234 236 234 340Z" fill="#57ab6b"/><path d="M106 340 Q106 260 150 256 Q194 260 194 340Z" fill="#d9ecb0"/><path d="M112 290h76M108 316h84" stroke="#bcd98d" stroke-width="5"/>
    <path d="M78 268 Q46 262 50 292 Q66 300 86 290ZM222 268 Q254 262 250 292 Q234 300 214 290Z" fill="#4b9a5f"/>
    <path d="M82 130 Q80 48 150 48 Q220 48 218 130 Q240 150 232 184 Q216 226 150 226 Q84 226 68 184 Q60 150 82 130Z" fill="#62bb77"/>
    <circle cx="106" cy="86" r="8" fill="#4b9a5f"/><circle cx="196" cy="80" r="10" fill="#4b9a5f"/><circle cx="176" cy="66" r="5" fill="#4b9a5f"/>
    <circle cx="118" cy="118" r="19" fill="#fff"/><circle cx="182" cy="118" r="19" fill="#fff"/>
    ${eyes(121, 179, 119, 9)}
    <ellipse cx="136" cy="156" rx="4" ry="5" fill="#357a49"/><ellipse cx="164" cy="156" rx="4" ry="5" fill="#357a49"/>
    ${cheeks(92, 208, 172, "#f2a33c")}
    ${mouth(182, 25, "#2d6b3f")}`,

  luna: `
    <path d="M196 78 Q264 92 250 176 Q276 236 236 312 Q206 318 196 280 Q214 220 194 176Z" fill="#8d6bc4"/><path d="M204 92 Q240 118 228 184 Q246 240 220 290 Q206 250 208 196Z" fill="#ef8fb4"/>
    <path d="M78 340 Q80 236 150 206 Q220 236 222 340Z" fill="#ebe0f4"/>
    <path d="M104 92 Q86 52 96 36 Q126 48 130 82ZM196 92 Q214 52 204 36 Q174 48 170 82Z" fill="#f7f1fb"/><path d="M108 80 Q100 58 102 50 Q116 58 120 76ZM192 80 Q200 58 198 50 Q184 58 180 76Z" fill="#f3b7cd"/>
    <path d="M136 82 L152 4 L166 82Z" fill="#f2c14b"/><path d="M140 62l22-8M145 40l14-6" stroke="#c98f1d" stroke-width="4" stroke-linecap="round"/>
    <path d="M90 134 Q90 74 150 74 Q210 74 210 134 Q212 220 150 224 Q88 220 90 134Z" fill="#fdf9ff"/>
    <path d="M112 90 Q138 60 168 76 Q196 84 196 116 Q176 96 158 104 Q134 118 104 116 Q100 102 112 90Z" fill="#8d6bc4"/><path d="M126 88 Q148 74 168 86 Q150 88 138 102 Q122 106 126 88Z" fill="#ef8fb4"/>
    <ellipse cx="150" cy="186" rx="48" ry="37" fill="#fbdde7"/>
    <ellipse cx="134" cy="170" rx="4" ry="5" fill="#cf87a2"/><ellipse cx="166" cy="170" rx="4" ry="5" fill="#cf87a2"/>
    ${eyes(122, 178, 138, 9)}
    ${cheeks(102, 198, 160, "#ef8fb4")}
    ${mouth(190, 16)}`,
};

export const drawCharacter = (id, { crop = false } = {}) =>
  `<svg class="figure" viewBox="${crop ? "20 0 260 250" : "0 0 300 340"}" aria-hidden="true"><g class="sway">${ART[id]}</g></svg>`;

// voices: tried in order against the voices this device has: Edge's natural ones, then Apple's,
// then the rest. They are never pitch-shifted: that is what makes a computer voice sound robotic.
export const CHARACTERS = [
  { id: "santa", name: "Santa", voices: ["Andrew", "Christopher", "Daniel", "Arthur", "UK English Male", "David"], hello: "Ho ho ho! Hello, my friend!", bye: "Ho ho ho! What a lovely talk. Bye bye, my friend!" },
  { id: "pip", name: "Pip the elf", voices: ["Ana Online", "Eric", "Tessa", "Samantha", "US English", "Zira"], hello: "Hi hi hi! I am Pip!", bye: "That was so fun! Bye bye!" },
  { id: "snowy", name: "Snowy", voices: ["Brian", "Guy", "Rishi", "Aaron", "Daniel", "UK English Male", "Mark"], hello: "Hello! I am Snowy. Brrr!", bye: "A big cold hug for you! Bye bye!" },
  { id: "jingle", name: "Jingle", voices: ["Emma", "Jenny", "Karen", "Samantha", "US English", "Zira"], hello: "Oh! Hello! I am Jingle.", bye: "I like talking with you. Bye bye!" },
  { id: "dot", name: "Dot the dino", voices: ["Maisie", "Michelle", "Samantha", "UK English Female", "Zira"], hello: "Rawr! Hello! I am Dot!", bye: "Stomp, stomp! Bye bye! Rawr!" },
  { id: "luna", name: "Luna", voices: ["Ava", "Aria", "Moira", "Samantha", "UK English Female", "Zira"], hello: "Hello, sweet friend! I am Luna.", bye: "Sweet dreams! Bye bye!" },
];

export const ACTIVITIES = [
  { id: "chat", emoji: "💬", name: "Talk" },
  { id: "animals", emoji: "🐮", name: "Animals" },
  { id: "simon", emoji: "🙌", name: "Copy me" },
  { id: "count", emoji: "🔢", name: "Count" },
];

// ---- Built-in script -------------------------------------------------------
// Each question: [question, [emoji, word, reply] x3]. In games, `answer` is the right word.

const q = (say, ...choices) => ({ say, choices: choices.map(([emoji, word, reply]) => ({ emoji, word, reply })) });
const quiz = (say, answer, right, hint, ...choices) => ({
  say, answer, hint,
  choices: choices.map(([emoji, word]) => ({ emoji, word, reply: word === answer ? right : `Good try! ${hint}` })),
});

export const SCRIPT = {
  santa: [
    q("How are you today?", ["😀", "happy", "You are happy! Me too!"], ["😴", "sleepy", "You are sleepy. Big yawn!"], ["😋", "hungry", "You are hungry! My tummy is too!"]),
    q("I love snacks! What do you like?", ["🍪", "cookies", "Yum! You like cookies!"], ["🍎", "apples", "Crunch! You like apples!"], ["🍌", "bananas", "Yum! You like bananas!"]),
    q("What toy do you like?", ["🧸", "teddy bear", "A soft teddy bear! I love hugs!"], ["🚗", "car", "A fast car! Vroom, vroom!"], ["⚽", "ball", "A ball! Kick, kick!"]),
    q("My hat is red. What color do you like?", ["🔴", "red", "Red! Red like my hat!"], ["🔵", "blue", "Blue! Blue like the sky!"], ["🟡", "yellow", "Yellow! Yellow like the sun!"]),
    q("Who do you love?", ["👩", "mommy", "You love your mommy! So sweet!"], ["👨", "daddy", "You love your daddy! So sweet!"], ["👵", "grandma", "You love your grandma! So sweet!"]),
    q("My reindeer can fly! What can you do?", ["🏃", "run", "You can run! So fast!"], ["🦘", "jump", "You can jump! Up, up, up!"], ["💃", "dance", "You can dance! Let's dance!"]),
  ],
  pip: [
    q("I make toys! What do we make?", ["🚂", "a train", "A train! Choo choo!"], ["🪁", "a kite", "A kite! Fly high!"], ["🤖", "a robot", "A robot! Beep boop!"]),
    q("I need paint! What color?", ["🟢", "green", "Green! Like my hat!"], ["🟣", "purple", "Purple! So pretty!"], ["🟠", "orange", "Orange! Orange, orange!"]),
    q("Oops! I lost my shoe! Where is it?", ["🛏️", "under the bed", "Under the bed! You found it!"], ["📦", "in the box", "In the box! You found it!"], ["🌳", "in the tree", "In the tree? How silly!"]),
    q("Is my toy big or small?", ["🐘", "big", "So big! Big like an elephant!"], ["🐭", "small", "So small! Small like a mouse!"], ["🤷", "I don't know", "Hee hee! I don't know too!"]),
    q("I hear music! What do you do?", ["💃", "dance", "Let's dance! Wiggle, wiggle!"], ["👏", "clap", "Clap, clap, clap!"], ["🎤", "sing", "La la la! You can sing!"]),
  ],
  snowy: [
    q("Is it hot or cold today?", ["🥶", "cold", "It is cold! I like cold!"], ["🥵", "hot", "It is hot! Oh no, I melt!"], ["🌧️", "rainy", "It is rainy! Drip, drop!"]),
    q("I wear a hat. What do you wear?", ["🧦", "socks", "Socks! Warm little feet!"], ["🧥", "a coat", "A coat! Nice and warm!"], ["👟", "shoes", "Shoes! Good for running!"]),
    q("What do we do in the snow?", ["⛄", "make a snowman", "Make a snowman! A friend for me!"], ["🛷", "go sledding", "Go sledding! Wheee!"], ["❄️", "catch snow", "Catch the snow! It is soft!"]),
    q("My nose is a carrot! What do you eat?", ["🥕", "carrots", "Carrots! Don't eat my nose!"], ["🍚", "rice", "Rice! Yum, yum!"], ["🍜", "noodles", "Noodles! Slurp, slurp!"]),
    q("Do you want a hug?", ["🤗", "yes please", "Big hug! Brrr, so cold!"], ["🖐️", "high five", "High five! Clap!"], ["👋", "a wave", "I wave to you! Hello!"]),
  ],
  jingle: [
    q("I can fly! Where do we go?", ["🌙", "the moon", "To the moon! Up, up, up!"], ["🏖️", "the beach", "To the beach! Splash!"], ["🏠", "home", "Home! I love home!"]),
    q("What do you see in the sky?", ["⭐", "stars", "Stars! Twinkle, twinkle!"], ["☁️", "clouds", "Clouds! Soft and white!"], ["🐦", "a bird", "A bird! Tweet, tweet!"]),
    q("I run fast! Are you fast or slow?", ["🐆", "fast", "You are fast! Zoom!"], ["🐢", "slow", "Slow like a turtle! That's nice."], ["🐰", "I hop", "You hop! Hop, hop, hop!"]),
    q("Who is your animal friend?", ["🐶", "dog", "A dog! Woof, woof!"], ["🐱", "cat", "A cat! Meow!"], ["🐰", "rabbit", "A rabbit! Hop, hop!"]),
    q("I am a little shy. How do you feel?", ["😀", "happy", "You are happy! I am happy too!"], ["🙈", "shy", "You are shy too! It's okay."], ["🤩", "excited", "You are excited! Yay!"]),
  ],
  dot: [
    q("I stomp! What do you do?", ["🦶", "stomp", "Stomp, stomp, stomp!"], ["🦘", "jump", "Jump, jump, jump!"], ["🦁", "roar", "Roar! Oh, so loud!"]),
    q("I eat leaves. What do you eat?", ["🍓", "strawberries", "Strawberries! Red and yummy!"], ["🧀", "cheese", "Cheese! Yum, yum!"], ["🥚", "eggs", "Eggs! I was in an egg!"]),
    q("What is very big?", ["🐘", "elephant", "An elephant! So, so big!"], ["🐋", "whale", "A whale! Big, big, big!"], ["🌳", "tree", "A tree! So tall!"]),
    q("I am green. What else is green?", ["🐸", "frog", "A frog! Ribbit!"], ["🥒", "cucumber", "A cucumber! Crunch!"], ["🍃", "leaf", "A leaf! My lunch!"]),
    q("I am sleepy. What do you need for bed?", ["🧸", "teddy bear", "A teddy bear! Good night, teddy!"], ["📖", "a book", "A book! Read to me!"], ["🥛", "milk", "Milk! Warm and nice!"]),
  ],
  luna: [
    q("I see a rainbow! What color do you see?", ["🔴", "red", "Red! Red like an apple!"], ["🟢", "green", "Green! Green like the grass!"], ["🟣", "purple", "Purple! Like my hair!"]),
    q("Let's go to the garden! What do you see?", ["🌸", "a flower", "A flower! It smells nice!"], ["🦋", "a butterfly", "A butterfly! Flutter, flutter!"], ["🐝", "a bee", "A bee! Buzz, buzz!"]),
    q("The moon is up. What do we do?", ["😴", "sleep", "Sleep. Good night, moon!"], ["🎶", "sing", "Sing! La la la!"], ["⭐", "count stars", "One, two, three stars!"]),
    q("I love dancing! How do we dance?", ["🌀", "spin", "Spin, spin, spin! Wheee!"], ["👏", "clap", "Clap, clap, clap!"], ["🦘", "hop", "Hop, hop, hop!"]),
    q("What makes you smile?", ["🤗", "hugs", "Hugs! Hugs are the best!"], ["🎈", "balloons", "Balloons! Up they go!"], ["🍦", "ice cream", "Ice cream! Yummy and cold!"]),
  ],
  animals: [
    quiz("I say moo! Who am I?", "cow", "Yes! A cow! Moo!", "I say moo. I give milk.", ["🐮", "cow"], ["🐱", "cat"], ["🦆", "duck"]),
    quiz("I say quack! Who am I?", "duck", "Yes! A duck! Quack!", "I say quack. I can swim.", ["🐶", "dog"], ["🦆", "duck"], ["🐷", "pig"]),
    quiz("I have a long nose! Who am I?", "elephant", "Yes! An elephant!", "I am very big and gray.", ["🐰", "rabbit"], ["🐭", "mouse"], ["🐘", "elephant"]),
    quiz("I hop, hop, hop! Who am I?", "rabbit", "Yes! A rabbit! Hop!", "I have long ears.", ["🐰", "rabbit"], ["🐟", "fish"], ["🐢", "turtle"]),
    quiz("I live in water! Who am I?", "fish", "Yes! A fish! Swim, swim!", "I swim, swim, swim.", ["🦁", "lion"], ["🐟", "fish"], ["🐔", "chicken"]),
    quiz("I like bananas! Who am I?", "monkey", "Yes! A monkey! Ooh ooh!", "I climb trees.", ["🐧", "penguin"], ["🐮", "cow"], ["🐵", "monkey"]),
  ],
  simon: ["Touch your nose!", "Clap your hands!", "Jump up high!", "Turn around!", "Touch your toes!", "Wave hello!", "Rub your tummy!", "Fly like a bird!"].map((act, i) =>
    q(`Simon says: ${act}`,
      ["✅", "I did it", ["Wow! You did it!", "Great job!", "Yay! So good!"][i % 3]],
      ["🔁", "again", `One more time! ${act} Good!`],
      ["😂", "so funny", "Hee hee! So funny!"])),
  count: [["🍎", "apples", 2], ["⭐", "stars", 3], ["🐟", "fish", 1], ["🍪", "cookies", 4], ["🎈", "balloons", 5], ["🐥", "chicks", 3]].map(([e, name, n]) => {
    const words = ["one", "two", "three", "four", "five"];
    const first = Math.min(Math.max(n - 2, 0), 2);
    const out = quiz(`How many ${name}?`, words[n - 1],
      `Yes! ${words[n - 1]}! ${words.slice(0, n).join(", ")}!`, `Count with me: ${words.slice(0, n).join(", ")}!`,
      ...[0, 1, 2].map((k) => [`${first + k + 1}\uFE0F\u20E3`, words[first + k]]));
    out.show = e.repeat(n);
    return out;
  }),
};
