/* =========================================================
   Bash in 10 Days — lesson content (English + Bangla)
   Each lesson: intro, analogy, diagram, commands, examples,
   tip, practice tasks and a mini quiz.
   NOTE: code lives in template strings, so "${" is written as "\${".
   ========================================================= */

const L = (en, bn) => ({ en, bn });

/* ---------- small diagram helpers ---------- */
const node = (icon, en, bn, sub = "", color = "#6366f1") =>
  `<div class="node" style="--c:${color}"><div class="ni">${icon}</div><b>${en}</b><small class="t-bn">${bn}</small>${sub ? `<small>${sub}</small>` : ""}</div>`;
const arrow = (label = "") => `<div class="arrow">➜${label ? `<span>${label}</span>` : ""}</div>`;
const flow = (...parts) => `<div class="flow">${parts.join("")}</div>`;

const LESSONS = [
  /* ===================== DAY 1 ===================== */
  {
    id: 1, emoji: "👋", time: "20 min",
    title: L("Meet the Terminal & Bash", "টার্মিনাল আর ব্যাশের সাথে পরিচয়"),
    intro: L(
      "<b>Bash</b> is a program that understands text commands. You type a command, press <kbd>Enter</kbd>, and Bash asks the computer to do it. The window where you type is called the <b>terminal</b>.",
      "<b>ব্যাশ (Bash)</b> একটি প্রোগ্রাম যে লেখা কমান্ড বোঝে। তুমি একটা কমান্ড লিখে <kbd>Enter</kbd> চাপলে ব্যাশ কম্পিউটারকে সেই কাজটা করতে বলে। যেই জানালায় তুমি লেখো, সেটাকে বলে <b>টার্মিনাল</b>।"
    ),
    analogy: {
      emoji: "🍽️",
      ...L(
        "Think of a restaurant: <b>you</b> are the customer, the <b>terminal</b> is the menu card you write on, <b>Bash</b> is the waiter who understands your order, and the <b>kernel</b> is the kitchen that actually cooks.",
        "একটা রেস্টুরেন্ট কল্পনা করো: <b>তুমি</b> হলে কাস্টমার, <b>টার্মিনাল</b> হলো অর্ডার লেখার কাগজ, <b>ব্যাশ</b> হলো ওয়েটার যে তোমার অর্ডার বোঝে, আর <b>কার্নেল</b> হলো রান্নাঘর যেখানে আসল কাজ হয়।"
      ),
    },
    diagram: flow(
      node("🧑", "You", "তুমি", "", "#f59e0b"), arrow("type"),
      node("🖥️", "Terminal", "টার্মিনাল", "the window", "#0ea5e9"), arrow("send"),
      node("🐚", "Bash (Shell)", "ব্যাশ (শেল)", "understands", "#16a34a"), arrow("ask"),
      node("⚙️", "Kernel", "কার্নেল", "OS core", "#6366f1"), arrow("run"),
      node("💾", "Hardware", "হার্ডওয়্যার", "CPU, disk", "#ec4899")
    ),
    caption: L("Your command travels from you → to the hardware, and the answer comes back.", "তোমার কমান্ড তোমার কাছ থেকে হার্ডওয়্যার পর্যন্ত যায়, তারপর উত্তর ফিরে আসে।"),
    setup: L(
      "<b>How to open Bash:</b> Linux → open <i>Terminal</i>. macOS → open <i>Terminal</i> (type <code>bash</code> if it shows zsh). Windows → install <b>Git Bash</b> or <b>WSL</b> (Ubuntu). No install? Use a free online one like <i>replit.com</i>.",
      "<b>ব্যাশ কীভাবে খুলবে:</b> লিনাক্স → <i>Terminal</i> খোলো। ম্যাক → <i>Terminal</i> খোলো (zsh দেখালে <code>bash</code> লেখো)। উইন্ডোজ → <b>Git Bash</b> বা <b>WSL</b> (Ubuntu) ইনস্টল করো। ইনস্টল ছাড়া চাইলে <i>replit.com</i> এর মতো অনলাইন টার্মিনাল ব্যবহার করো।"
    ),
    commands: [
      ["echo text", "Print text on screen", "স্ক্রিনে লেখা দেখায়"],
      ["whoami", "Shows your username", "তোমার ইউজারনেম দেখায়"],
      ["date", "Shows today's date & time", "আজকের তারিখ ও সময় দেখায়"],
      ["clear", "Cleans the screen", "স্ক্রিন পরিষ্কার করে"],
      ["history", "Lists commands you typed", "আগে লেখা কমান্ডগুলোর তালিকা"],
    ],
    examples: [
      {
        title: L("Say hello", "হ্যালো বলো"),
        code: `echo "Hello, World!"`,
        output: `Hello, World!`,
        explain: L(
          "<code>echo</code> repeats whatever you give it. The <code>$</code> sign is the <b>prompt</b> — it means “Bash is ready”. Don't type the <code>$</code>.",
          "<code>echo</code> তুমি যা দাও সেটাই ফিরিয়ে দেখায়। <code>$</code> চিহ্নটা হলো <b>প্রম্পট</b> — মানে “ব্যাশ প্রস্তুত”। <code>$</code> নিজে টাইপ করবে না।"
        ),
      },
      {
        title: L("Who am I and what time is it?", "আমি কে আর এখন কয়টা বাজে?"),
        code: `whoami\ndate`,
        output: `rahim\nSat Dec 19 10:30:00 +06 2026`,
        explain: L(
          "Each line is a separate command. Bash runs them one by one. Your output will show <i>your</i> name and time.",
          "প্রতিটি লাইন আলাদা কমান্ড। ব্যাশ একটার পর একটা চালায়। তোমার স্ক্রিনে <i>তোমার</i> নাম আর সময় দেখাবে।"
        ),
      },
    ],
    tip: L(
      "Press <kbd>↑</kbd> (up arrow) to bring back the last command. Press <kbd>Tab</kbd> to auto-complete. These two keys save hours!",
      "<kbd>↑</kbd> (উপরের তীর) চাপলে আগের কমান্ড ফিরে আসে। <kbd>Tab</kbd> চাপলে বাকিটা নিজে থেকে পূরণ হয়। এই দুটো কী অনেক সময় বাঁচায়!"
    ),
    tasks: [
      { ...L("Open a terminal and type <code>echo \"I am learning Bash\"</code>", "টার্মিনাল খুলে লেখো <code>echo \"I am learning Bash\"</code>") },
      { ...L("Run <code>whoami</code> and <code>date</code>", "<code>whoami</code> আর <code>date</code> চালাও") },
      { ...L("Use the ↑ key to repeat a command, then run <code>clear</code>", "↑ কী দিয়ে আগের কমান্ড আবার চালাও, তারপর <code>clear</code> লেখো") },
    ],
    quiz: [
      { q: L("Which command prints text on the screen?", "কোন কমান্ড স্ক্রিনে লেখা দেখায়?"), options: ["date", "echo", "clear"], answer: 1,
        why: L("echo prints whatever you give it.", "echo তুমি যা দাও তা-ই দেখায়।") },
      { q: L("What does the $ at the start of a line mean?", "লাইনের শুরুতে $ মানে কী?"),
        options: [L("Money", "টাকা"), L("Bash is ready (prompt)", "ব্যাশ প্রস্তুত (প্রম্পট)"), L("An error", "একটা ভুল")], answer: 1,
        why: L("It's the prompt — you don't type it.", "এটা প্রম্পট — এটা টাইপ করতে হয় না।") },
    ],
  },

  /* ===================== DAY 2 ===================== */
  {
    id: 2, emoji: "🧭", time: "25 min",
    title: L("Moving Around: Folders & Paths", "ঘোরাঘুরি: ফোল্ডার আর পাথ"),
    intro: L(
      "Your files live in <b>folders</b> (also called <b>directories</b>). They form a big upside-down tree. The very top is <code>/</code> (root). Your personal folder is <code>~</code> (home).",
      "তোমার ফাইলগুলো থাকে <b>ফোল্ডারে</b> (একে <b>ডিরেক্টরি</b>ও বলে)। এগুলো মিলে একটা উল্টো গাছের মতো। সবার উপরে <code>/</code> (রুট)। তোমার নিজের ফোল্ডার হলো <code>~</code> (হোম)।"
    ),
    analogy: {
      emoji: "🏢",
      ...L(
        "The computer is a building. <code>/</code> is the main gate, folders are floors and rooms. <code>pwd</code> tells you which room you are in; <code>cd</code> walks you to another room.",
        "কম্পিউটারটা একটা বিল্ডিং। <code>/</code> হলো মেইন গেট, ফোল্ডারগুলো তলা আর রুম। <code>pwd</code> বলে তুমি কোন রুমে আছো; <code>cd</code> তোমাকে অন্য রুমে নিয়ে যায়।"
      ),
    },
    diagram: `<div class="center"><div class="tree"><span class="d">/</span>                    <span class="c"># root · রুট</span>
├── <span class="d">bin/</span>             <span class="c"># programs</span>
├── <span class="d">etc/</span>             <span class="c"># settings</span>
└── <span class="d">home/</span>
    └── <span class="d h">rahim/</span>        <span class="c"># ~  (home · হোম)</span>
        ├── <span class="d">Documents/</span>
        │   └── <span class="f">notes.txt</span>
        ├── <span class="d">Pictures/</span>
        └── <span class="d">projects/</span>
            └── <span class="f">hello.sh</span></div></div>`,
    caption: L("Absolute path of notes.txt: /home/rahim/Documents/notes.txt", "notes.txt এর পুরো (absolute) পাথ: /home/rahim/Documents/notes.txt"),
    commands: [
      ["pwd", "Print Working Directory — where am I?", "আমি এখন কোথায় আছি?"],
      ["ls", "List files in this folder", "এই ফোল্ডারের ফাইলগুলো দেখায়"],
      ["ls -l", "Long list with details", "বিস্তারিতসহ তালিকা"],
      ["ls -a", "Show hidden files too (start with .)", "লুকানো ফাইলও দেখায় (. দিয়ে শুরু)"],
      ["cd folder", "Go into a folder", "ফোল্ডারে ঢোকো"],
      ["cd ..", "Go up one level", "এক ধাপ উপরে যাও"],
      ["cd ~ or cd", "Go home", "হোম ফোল্ডারে ফেরো"],
    ],
    examples: [
      {
        title: L("Where am I? What is here?", "আমি কোথায়? এখানে কী আছে?"),
        code: `pwd\nls`,
        output: `/home/rahim\nDocuments  Pictures  projects`,
        explain: L("<code>pwd</code> shows your current location. <code>ls</code> shows what's inside it.", "<code>pwd</code> তোমার বর্তমান অবস্থান দেখায়। <code>ls</code> দেখায় সেখানে কী কী আছে।"),
      },
      {
        title: L("Walk in and walk out", "ভেতরে যাও, বাইরে আসো"),
        code: `cd Documents\npwd\ncd ..\npwd`,
        output: `/home/rahim/Documents\n/home/rahim`,
        explain: L("<code>..</code> always means “the parent folder” (one step up). <code>.</code> means “this folder”.", "<code>..</code> সবসময় মানে “উপরের ফোল্ডার” (এক ধাপ উপরে)। <code>.</code> মানে “এই ফোল্ডার”।"),
      },
      {
        title: L("Absolute vs relative path", "অ্যাবসোলিউট বনাম রিলেটিভ পাথ"),
        code: `cd /home/rahim/projects   # absolute: starts with /\ncd ../Pictures            # relative: from where I am`,
        output: ``,
        explain: L(
          "An <b>absolute</b> path starts from <code>/</code> and works from anywhere. A <b>relative</b> path starts from your current folder.",
          "<b>অ্যাবসোলিউট</b> পাথ <code>/</code> থেকে শুরু হয়, যেকোনো জায়গা থেকে কাজ করে। <b>রিলেটিভ</b> পাথ তোমার বর্তমান ফোল্ডার থেকে শুরু হয়।"
        ),
      },
    ],
    tip: L("Lost? Just type <code>cd</code> alone — it always takes you home.", "হারিয়ে গেছো? শুধু <code>cd</code> লেখো — সবসময় হোমে নিয়ে যাবে।"),
    tasks: [
      L("Run <code>pwd</code> and read your location", "<code>pwd</code> চালিয়ে তোমার অবস্থান দেখো"),
      L("Use <code>ls -la</code> to see hidden files", "<code>ls -la</code> দিয়ে লুকানো ফাইল দেখো"),
      L("Go to <code>/</code>, list it, then come back home with <code>cd</code>", "<code>/</code> এ যাও, <code>ls</code> করো, তারপর <code>cd</code> দিয়ে হোমে ফেরো"),
    ],
    quiz: [
      { q: L("Which command tells you your current folder?", "কোন কমান্ড বর্তমান ফোল্ডার জানায়?"), options: ["ls", "pwd", "cd"], answer: 1,
        why: L("pwd = print working directory.", "pwd = print working directory (বর্তমান ডিরেক্টরি)।") },
      { q: L("What does cd .. do?", "cd .. কী করে?"),
        options: [L("Goes up one folder", "এক ধাপ উপরের ফোল্ডারে যায়"), L("Deletes a folder", "ফোল্ডার মুছে দেয়"), L("Goes to root", "রুটে যায়")], answer: 0,
        why: L(".. is the parent folder.", ".. হলো উপরের (প্যারেন্ট) ফোল্ডার।") },
    ],
  },

  /* ===================== DAY 3 ===================== */
  {
    id: 3, emoji: "📁", time: "30 min",
    title: L("Create, Copy, Move, Delete", "তৈরি, কপি, সরানো, মুছে ফেলা"),
    intro: L(
      "Today you become the boss of files. You will create folders and files, copy them, rename or move them, and delete them.",
      "আজ তুমি ফাইলের মালিক হবে। ফোল্ডার ও ফাইল তৈরি করবে, কপি করবে, নাম বদলাবে বা সরাবে, আর মুছে ফেলবে।"
    ),
    analogy: {
      emoji: "📦",
      ...L("<code>cp</code> is a photocopy machine (original stays). <code>mv</code> is picking a box up and putting it somewhere else (original is gone). <code>rm</code> is a shredder — <b>no Recycle Bin!</b>",
        "<code>cp</code> হলো ফটোকপি মেশিন (আসলটা থেকে যায়)। <code>mv</code> হলো বাক্স তুলে অন্য জায়গায় রাখা (আগের জায়গায় আর থাকে না)। <code>rm</code> হলো কাগজ কাটার মেশিন — <b>কোনো রিসাইকেল বিন নেই!</b>"),
    },
    diagram: flow(
      node("🆕", "mkdir / touch", "তৈরি করো", "create", "#16a34a"), arrow(),
      node("📝", "cat / nano", "লেখো ও পড়ো", "write & read", "#0ea5e9"), arrow(),
      node("📄📄", "cp", "কপি", "copy", "#6366f1"), arrow(),
      node("🚚", "mv", "সরাও / নাম বদলাও", "move / rename", "#f59e0b"), arrow(),
      node("🗑️", "rm", "মুছে ফেলো", "delete forever", "#dc2626")
    ),
    caption: L("The life of a file", "একটা ফাইলের জীবনচক্র"),
    commands: [
      ["mkdir name", "Make a new folder", "নতুন ফোল্ডার বানাও"],
      ["mkdir -p a/b/c", "Make nested folders at once", "একসাথে ভেতরে-ভেতরে ফোল্ডার"],
      ["touch file.txt", "Create an empty file", "খালি ফাইল বানাও"],
      ["cat file.txt", "Show the file's content", "ফাইলের লেখা দেখাও"],
      ["cp a.txt b.txt", "Copy a file", "ফাইল কপি করো"],
      ["cp -r dir1 dir2", "Copy a whole folder", "পুরো ফোল্ডার কপি করো"],
      ["mv old new", "Rename or move", "নাম বদলাও বা সরাও"],
      ["rm file", "Delete a file", "ফাইল মুছে ফেলো"],
      ["rm -r folder", "Delete a folder and everything inside", "ফোল্ডারসহ ভেতরের সব মুছে ফেলো"],
    ],
    examples: [
      {
        title: L("Build a little workspace", "ছোট একটা কাজের জায়গা বানাও"),
        code: `mkdir practice\ncd practice\ntouch notes.txt todo.txt\nls`,
        output: `notes.txt  todo.txt`,
        explain: L("<code>touch</code> can create many files at once — just list them with spaces.", "<code>touch</code> দিয়ে একসাথে অনেক ফাইল বানানো যায় — শুধু স্পেস দিয়ে নামগুলো লেখো।"),
      },
      {
        title: L("Write into a file and read it", "ফাইলে লেখো আর পড়ো"),
        code: `echo "Buy milk" > todo.txt\ncat todo.txt`,
        output: `Buy milk`,
        explain: L("The <code>&gt;</code> sends echo's text into the file instead of the screen. (More on this in Day 6!)", "<code>&gt;</code> চিহ্ন echo এর লেখাটা স্ক্রিনের বদলে ফাইলে পাঠায়। (৬ষ্ঠ দিনে বিস্তারিত!)"),
      },
      {
        title: L("Copy, rename, delete", "কপি, নাম বদল, মুছে ফেলা"),
        code: `cp todo.txt backup.txt\nmv notes.txt diary.txt\nrm backup.txt\nls`,
        output: `diary.txt  todo.txt`,
        explain: L("<code>mv</code> with a new name = rename. <code>mv</code> with a folder = move into that folder.", "<code>mv</code> এর সাথে নতুন নাম = নাম বদল। <code>mv</code> এর সাথে ফোল্ডার = সেই ফোল্ডারে সরানো।"),
      },
    ],
    tip: L("⚠️ <code>rm</code> does not ask and there is no undo. Use <code>rm -i</code> to make it ask “are you sure?” first.", "⚠️ <code>rm</code> কিছু জিজ্ঞেস করে না, ফেরতও আনা যায় না। <code>rm -i</code> দিলে আগে জিজ্ঞেস করবে “নিশ্চিত?”"),
    tasks: [
      L("Create folder <code>school</code> with sub-folders <code>math</code> and <code>english</code> (hint: <code>mkdir -p</code>)", "<code>school</code> ফোল্ডার আর তার ভেতরে <code>math</code> ও <code>english</code> বানাও (ইঙ্গিত: <code>mkdir -p</code>)"),
      L("Create <code>math/homework.txt</code> and write a line into it with echo", "<code>math/homework.txt</code> বানাও আর echo দিয়ে একটা লাইন লেখো"),
      L("Copy it to <code>english/</code>, rename the copy, then delete it", "এটা <code>english/</code> এ কপি করো, কপির নাম বদলাও, তারপর মুছে ফেলো"),
    ],
    quiz: [
      { q: L("Which command renames a file?", "কোন কমান্ড ফাইলের নাম বদলায়?"), options: ["cp", "mv", "rename -x"], answer: 1,
        why: L("mv old new renames.", "mv old new দিয়ে নাম বদলানো হয়।") },
      { q: L("Where do files go after rm?", "rm এর পর ফাইল কোথায় যায়?"),
        options: [L("Recycle Bin", "রিসাইকেল বিন"), L("They are gone forever", "চিরতরে মুছে যায়"), L("Home folder", "হোম ফোল্ডারে")], answer: 1,
        why: L("rm has no trash can. Be careful!", "rm এর কোনো ময়লার ঝুড়ি নেই। সাবধান!") },
    ],
  },

  /* ===================== DAY 4 ===================== */
  {
    id: 4, emoji: "🔍", time: "30 min",
    title: L("Read & Search Files", "ফাইল পড়া ও খোঁজা"),
    intro: L(
      "Files can be huge. Today you learn to peek at the start or end of a file, count lines, and find words or files quickly.",
      "ফাইল অনেক বড় হতে পারে। আজ শিখবে ফাইলের শুরু বা শেষ দেখা, লাইন গোনা, আর দ্রুত শব্দ বা ফাইল খুঁজে বের করা।"
    ),
    analogy: {
      emoji: "📚",
      ...L("<code>head</code> reads the first page of a book, <code>tail</code> reads the last page, <code>grep</code> is a highlighter that marks lines with your word, and <code>find</code> is the librarian who finds the book.",
        "<code>head</code> বইয়ের প্রথম পাতা পড়ে, <code>tail</code> শেষ পাতা পড়ে, <code>grep</code> হাইলাইটার যা তোমার শব্দওয়ালা লাইন দাগায়, আর <code>find</code> হলো লাইব্রেরিয়ান যে বইটা খুঁজে দেয়।"),
    },
    diagram: `<div class="stack">
      <div class="row" style="background:#0ea5e9"><span>head -n 3</span><small>first 3 lines · প্রথম ৩ লাইন</small></div>
      <div class="row" style="background:#94a3b8"><span>line 4 …</span><small>…</small></div>
      <div class="row" style="background:#f59e0b"><span>grep "error" → line 6</span><small>match · মিলেছে</small></div>
      <div class="row" style="background:#94a3b8"><span>line 7 …</span><small>…</small></div>
      <div class="row" style="background:#6366f1"><span>tail -n 2</span><small>last 2 lines · শেষ ২ লাইন</small></div>
    </div>`,
    caption: L("Different tools look at different parts of the same file", "একই ফাইলের ভিন্ন ভিন্ন অংশ দেখে ভিন্ন টুল"),
    commands: [
      ["head file", "First 10 lines", "প্রথম ১০ লাইন"],
      ["tail file", "Last 10 lines", "শেষ ১০ লাইন"],
      ["less file", "Scroll a big file (q to quit)", "বড় ফাইল স্ক্রল করো (q দিয়ে বের হও)"],
      ["wc -l file", "Count lines", "লাইন গোনো"],
      ["grep word file", "Find lines containing word", "শব্দ আছে এমন লাইন খোঁজো"],
      ["grep -i word file", "…ignore UPPER/lower case", "…বড়/ছোট হাতের অক্ষর উপেক্ষা করে"],
      ["find . -name '*.txt'", "Find files by name", "নাম দিয়ে ফাইল খোঁজো"],
    ],
    examples: [
      {
        title: L("Make a sample file", "একটা নমুনা ফাইল বানাও"),
        code: `printf "apple\\nbanana\\nmango\\nApple pie\\ngrape\\n" > fruits.txt\nwc -l fruits.txt`,
        output: `5 fruits.txt`,
        explain: L("<code>printf</code> is like echo but understands <code>\\n</code> (new line). <code>wc -l</code> counts lines.", "<code>printf</code> echo এর মতো, তবে <code>\\n</code> (নতুন লাইন) বোঝে। <code>wc -l</code> লাইন গোনে।"),
      },
      {
        title: L("First and last lines", "প্রথম আর শেষ লাইন"),
        code: `head -n 2 fruits.txt\ntail -n 1 fruits.txt`,
        output: `apple\nbanana\ngrape`,
        explain: L("<code>-n 2</code> means “2 lines”.", "<code>-n 2</code> মানে “২টা লাইন”।"),
      },
      {
        title: L("Search inside a file", "ফাইলের ভেতরে খোঁজো"),
        code: `grep apple fruits.txt\ngrep -i apple fruits.txt`,
        output: `apple\napple\nApple pie`,
        explain: L("Without <code>-i</code>, “Apple” and “apple” are different. With <code>-i</code> both match.", "<code>-i</code> ছাড়া “Apple” আর “apple” আলাদা। <code>-i</code> দিলে দুটোই মেলে।"),
      },
      {
        title: L("Find files anywhere", "যেকোনো জায়গায় ফাইল খোঁজো"),
        code: `find ~ -name "*.txt"`,
        output: `/home/rahim/practice/todo.txt\n/home/rahim/practice/fruits.txt`,
        explain: L("<code>*</code> is a wildcard: “anything”. So <code>*.txt</code> = every name ending with .txt.", "<code>*</code> হলো ওয়াইল্ডকার্ড: “যেকোনো কিছু”। তাই <code>*.txt</code> = .txt দিয়ে শেষ হওয়া সব নাম।"),
      },
    ],
    tip: L("<code>tail -f logfile</code> keeps watching a file live — great for logs. Stop with <kbd>Ctrl</kbd>+<kbd>C</kbd>.", "<code>tail -f logfile</code> ফাইলটা লাইভ দেখতে থাকে — লগ দেখার জন্য দারুণ। <kbd>Ctrl</kbd>+<kbd>C</kbd> দিয়ে থামাও।"),
    tasks: [
      L("Create <code>fruits.txt</code> like the example", "উদাহরণের মতো <code>fruits.txt</code> বানাও"),
      L("Show only the last 3 lines", "শুধু শেষ ৩ লাইন দেখাও"),
      L("Find all lines with “an” using grep", "grep দিয়ে “an” আছে এমন সব লাইন বের করো"),
      L("Find every <code>.txt</code> file in your home", "হোমে থাকা সব <code>.txt</code> ফাইল খুঁজে বের করো"),
    ],
    quiz: [
      { q: L("Which shows the LAST lines of a file?", "কোনটা ফাইলের শেষের লাইন দেখায়?"), options: ["head", "tail", "less"], answer: 1,
        why: L("tail = the end.", "tail = শেষ অংশ।") },
      { q: L("grep -i means…", "grep -i মানে…"),
        options: [L("ignore case", "বড়/ছোট হাতের অক্ষর উপেক্ষা"), L("inverse", "উল্টো"), L("insert", "ঢোকানো")], answer: 0,
        why: L("-i = ignore case.", "-i = ignore case।") },
    ],
  },

  /* ===================== DAY 5 ===================== */
  {
    id: 5, emoji: "🔐", time: "30 min",
    title: L("Permissions: Who Can Do What", "পারমিশন: কে কী করতে পারে"),
    intro: L(
      "Every file has 3 permissions — <b>r</b>ead, <b>w</b>rite, e<b>x</b>ecute — for 3 kinds of people: the <b>owner</b>, the <b>group</b>, and <b>others</b>.",
      "প্রতিটি ফাইলের ৩টা পারমিশন আছে — <b>r</b> (পড়া), <b>w</b> (লেখা), <b>x</b> (চালানো) — ৩ ধরনের মানুষের জন্য: <b>মালিক</b>, <b>গ্রুপ</b>, আর <b>অন্যরা</b>।"
    ),
    analogy: {
      emoji: "🏠",
      ...L("Your diary: <b>you</b> can read and write it, your <b>family</b> (group) can only read it, and <b>strangers</b> (others) can't touch it.",
        "তোমার ডায়েরি: <b>তুমি</b> পড়তে ও লিখতে পারো, তোমার <b>পরিবার</b> (গ্রুপ) শুধু পড়তে পারে, আর <b>অপরিচিতরা</b> (অন্যরা) ছুঁতেও পারে না।"),
    },
    diagram: `<div class="perm">
      <div class="grp"><div class="cells"><div class="cell" style="background:#64748b">-</div></div><div class="glabel">type<small class="t-bn">ধরন</small></div></div>
      <div class="grp"><div class="cells"><div class="cell" style="background:#16a34a">r</div><div class="cell" style="background:#16a34a">w</div><div class="cell" style="background:#16a34a">x</div></div><div class="glabel">👤 owner<small class="t-bn">মালিক</small></div></div>
      <div class="grp"><div class="cells"><div class="cell" style="background:#0ea5e9">r</div><div class="cell" style="background:#cbd5e1">-</div><div class="cell" style="background:#0ea5e9">x</div></div><div class="glabel">👥 group<small class="t-bn">গ্রুপ</small></div></div>
      <div class="grp"><div class="cells"><div class="cell" style="background:#f59e0b">r</div><div class="cell" style="background:#cbd5e1">-</div><div class="cell" style="background:#cbd5e1">-</div></div><div class="glabel">🌍 others<small class="t-bn">অন্যরা</small></div></div>
    </div>
    <table class="num-table">
      <tr><th>Letter</th><th>Meaning · মানে</th><th>Number</th></tr>
      <tr><td><b>r</b></td><td>read · পড়া</td><td>4</td></tr>
      <tr><td><b>w</b></td><td>write · লেখা</td><td>2</td></tr>
      <tr><td><b>x</b></td><td>execute · চালানো</td><td>1</td></tr>
      <tr><td colspan="3">rwx = 4+2+1 = <b>7</b> &nbsp;·&nbsp; r-x = 4+1 = <b>5</b> &nbsp;·&nbsp; r-- = <b>4</b> &nbsp;→&nbsp; <code>chmod 754</code></td></tr>
    </table>`,
    caption: L("-rwxr-xr-- read as: owner 7, group 5, others 4", "-rwxr-xr-- কে পড়ো: মালিক ৭, গ্রুপ ৫, অন্যরা ৪"),
    commands: [
      ["ls -l", "See permissions", "পারমিশন দেখো"],
      ["chmod +x file", "Make it runnable", "চালানোর যোগ্য করো"],
      ["chmod 644 file", "rw-r--r-- (normal file)", "rw-r--r-- (সাধারণ ফাইল)"],
      ["chmod 755 file", "rwxr-xr-x (script / program)", "rwxr-xr-x (স্ক্রিপ্ট / প্রোগ্রাম)"],
      ["chmod 600 file", "Only me can read/write (secrets)", "শুধু আমি পড়তে/লিখতে পারব (গোপন)"],
      ["sudo command", "Run as the admin (root)", "অ্যাডমিন (root) হিসেবে চালাও"],
    ],
    examples: [
      {
        title: L("Read the permission string", "পারমিশন লেখাটা পড়ো"),
        code: `touch secret.txt\nls -l secret.txt`,
        output: `-rw-r--r-- 1 rahim rahim 0 Dec 19 10:40 secret.txt`,
        explain: L("Owner can read+write, group and others can only read. Then come owner name, group name, size, date and file name.", "মালিক পড়তে+লিখতে পারে, গ্রুপ আর অন্যরা শুধু পড়তে পারে। এরপর আছে মালিকের নাম, গ্রুপ, সাইজ, তারিখ ও ফাইলের নাম।"),
      },
      {
        title: L("Lock it for yourself only", "শুধু নিজের জন্য তালা দাও"),
        code: `chmod 600 secret.txt\nls -l secret.txt`,
        output: `-rw------- 1 rahim rahim 0 Dec 19 10:40 secret.txt`,
        explain: L("6 = rw for owner, 0 = nothing for group, 0 = nothing for others.", "৬ = মালিকের rw, ০ = গ্রুপের কিছুই না, ০ = অন্যদের কিছুই না।"),
      },
      {
        title: L("Make a script runnable", "স্ক্রিপ্টকে চালানোর যোগ্য করো"),
        code: `echo 'echo "I run!"' > run.sh\n./run.sh\nchmod +x run.sh\n./run.sh`,
        output: `bash: ./run.sh: Permission denied\nI run!`,
        explain: L("Without <b>x</b> you get “Permission denied”. After <code>chmod +x</code> it works.", "<b>x</b> ছাড়া “Permission denied” আসে। <code>chmod +x</code> দেওয়ার পর চলে।"),
      },
    ],
    tip: L("Remember <b>4-2-1</b>: read=4, write=2, execute=1. Add them up for each group.", "মনে রাখো <b>৪-২-১</b>: পড়া=৪, লেখা=২, চালানো=১। প্রতিটি দলের জন্য যোগ করো।"),
    tasks: [
      L("Run <code>ls -l</code> in your home and read 3 permission strings", "হোমে <code>ls -l</code> চালিয়ে ৩টা পারমিশন পড়ো"),
      L("Create a file and change it to <code>rwxr-x---</code> (what number?)", "একটা ফাইল বানাও আর <code>rwxr-x---</code> করো (সংখ্যা কত?)"),
      L("Make a script with <code>chmod +x</code> and run it with <code>./</code>", "<code>chmod +x</code> দিয়ে একটা স্ক্রিপ্ট চালানোর যোগ্য করে <code>./</code> দিয়ে চালাও"),
    ],
    quiz: [
      { q: L("What number is rwx?", "rwx এর সংখ্যা কত?"), options: ["5", "6", "7"], answer: 2,
        why: L("4 + 2 + 1 = 7", "৪ + ২ + ১ = ৭") },
      { q: L("chmod 644 gives the owner…", "chmod 644 মালিককে দেয়…"),
        options: ["rw-", "r--", "rwx"], answer: 0,
        why: L("6 = 4 + 2 = read + write.", "৬ = ৪ + ২ = পড়া + লেখা।") },
    ],
  },

  /* ===================== DAY 6 ===================== */
  {
    id: 6, emoji: "🚰", time: "35 min",
    title: L("Redirection & Pipes", "রিডাইরেকশন আর পাইপ"),
    intro: L(
      "Commands print to the screen by default. With <code>&gt;</code> you can send that output into a file. With <code>|</code> (pipe) you can send it into <b>another command</b> — like joining water pipes.",
      "কমান্ড সাধারণত স্ক্রিনে লেখে। <code>&gt;</code> দিয়ে সেই আউটপুট ফাইলে পাঠাতে পারো। <code>|</code> (পাইপ) দিয়ে পাঠাতে পারো <b>আরেকটা কমান্ডে</b> — যেন পানির পাইপ জোড়া লাগানো।"
    ),
    analogy: {
      emoji: "🏭",
      ...L("A factory line: the first machine washes fruit, the next cuts it, the last packs it. Each command does one small job and passes the result along with <code>|</code>.",
        "একটা কারখানার লাইন: প্রথম মেশিন ফল ধোয়, পরেরটা কাটে, শেষটা প্যাক করে। প্রতিটি কমান্ড ছোট একটা কাজ করে আর <code>|</code> দিয়ে ফলাফল পরেরটাকে দেয়।"),
    },
    diagram: flow(
      node("📜", "cat fruits.txt", "সব লাইন দেয়", "", "#0ea5e9"), arrow("|"),
      node("🔎", "grep an", "an বাছাই করে", "", "#f59e0b"), arrow("|"),
      node("🔤", "sort", "সাজায়", "", "#6366f1"), arrow("&gt;"),
      node("💾", "result.txt", "ফাইলে জমা", "", "#16a34a")
    ) + `<div class="tree" style="display:block;margin-top:16px;white-space:normal">
      <b>&gt;</b>&nbsp; write (overwrite) · নতুন করে লেখে (আগেরটা মুছে)<br>
      <b>&gt;&gt;</b> append (add at end) · শেষে যোগ করে<br>
      <b>&lt;</b>&nbsp; read input from file · ফাইল থেকে ইনপুট নেয়<br>
      <b>2&gt;</b> save errors · এরর আলাদা ফাইলে রাখে<br>
      <b>|</b>&nbsp; pipe to next command · পরের কমান্ডে পাঠায়</div>`,
    caption: L("Output flows left to right, like water in a pipe", "আউটপুট বাম থেকে ডানে যায়, পাইপের পানির মতো"),
    commands: [
      ["cmd > file", "Save output (replace)", "আউটপুট সেভ (পুরোনোটা মুছে)"],
      ["cmd >> file", "Add output to the end", "আউটপুট শেষে যোগ"],
      ["cmd 2> err.txt", "Save only errors", "শুধু এরর সেভ"],
      ["cmd1 | cmd2", "Feed output into next command", "আউটপুট পরের কমান্ডে দাও"],
      ["sort", "Sort lines A→Z", "লাইন A→Z সাজাও"],
      ["uniq", "Remove duplicate neighbours", "পাশাপাশি একই লাইন বাদ দাও"],
      ["wc -l", "Count lines", "লাইন গোনো"],
    ],
    examples: [
      {
        title: L("Overwrite vs append", "মুছে লেখা বনাম যোগ করা"),
        code: `echo "Day 1" > log.txt\necho "Day 2" >> log.txt\ncat log.txt\necho "New!" > log.txt\ncat log.txt`,
        output: `Day 1\nDay 2\nNew!`,
        explain: L("<code>&gt;&gt;</code> keeps old lines. A single <code>&gt;</code> wipes the file first — careful!", "<code>&gt;&gt;</code> পুরোনো লাইন রাখে। একটা <code>&gt;</code> আগে ফাইল খালি করে দেয় — সাবধান!"),
      },
      {
        title: L("Your first pipe", "তোমার প্রথম পাইপ"),
        code: `ls | wc -l`,
        output: `4`,
        explain: L("<code>ls</code> lists files, <code>wc -l</code> counts them. Result: how many files are here.", "<code>ls</code> ফাইলের তালিকা দেয়, <code>wc -l</code> গোনে। ফল: এখানে কয়টা ফাইল আছে।"),
      },
      {
        title: L("A 3-step pipeline", "৩ ধাপের পাইপলাইন"),
        code: `cat fruits.txt | grep an | sort -r > result.txt\ncat result.txt`,
        output: `mango\nbanana`,
        explain: L("Read → keep lines with “an” → sort (<code>-r</code> = reverse, Z→A) → save. Exactly like the diagram above.", "পড়ো → “an” আছে এমন লাইন রাখো → সাজাও (<code>-r</code> = উল্টো, Z→A) → সেভ করো। ঠিক উপরের ডায়াগ্রামের মতো।"),
      },
    ],
    tip: L("Build pipes step by step: run the first command, add <code>| next</code>, run again, and so on. You'll always see what's happening.", "পাইপ ধাপে ধাপে বানাও: প্রথম কমান্ড চালাও, তারপর <code>| next</code> যোগ করে আবার চালাও। সবসময় বুঝতে পারবে কী হচ্ছে।"),
    tasks: [
      L("Use <code>&gt;&gt;</code> to add 3 lines to <code>diary.txt</code>", "<code>&gt;&gt;</code> দিয়ে <code>diary.txt</code> তে ৩টা লাইন যোগ করো"),
      L("Count how many files are in <code>/etc</code> using a pipe", "পাইপ দিয়ে <code>/etc</code> এ কয়টা ফাইল আছে গোনো"),
      L("Sort <code>fruits.txt</code> and save it to <code>sorted.txt</code>", "<code>fruits.txt</code> সাজিয়ে <code>sorted.txt</code> এ সেভ করো"),
    ],
    quiz: [
      { q: L("Which symbol ADDS to the end of a file?", "কোন চিহ্ন ফাইলের শেষে যোগ করে?"), options: [">", ">>", "|"], answer: 1,
        why: L(">> appends.", ">> যোগ করে (append)।") },
      { q: L("What does | do?", "| কী করে?"),
        options: [L("Sends output to the next command", "আউটপুট পরের কমান্ডে পাঠায়"), L("Deletes output", "আউটপুট মুছে দেয়"), L("Means OR", "মানে অথবা")], answer: 0,
        why: L("The pipe connects commands.", "পাইপ কমান্ডগুলো জোড়া লাগায়।") },
    ],
  },

  /* ===================== DAY 7 ===================== */
  {
    id: 7, emoji: "📦", time: "50 min",
    title: L("Variables & User Input", "ভেরিয়েবল আর ইউজার ইনপুট"),
    intro: L(
      "A <b>variable</b> is a labelled box that stores a value. You create it with <code>name=value</code> (<b>no spaces</b> around =) and use it with <code>$name</code>.",
      "<b>ভেরিয়েবল</b> হলো নাম লেখা একটা বাক্স যাতে একটা মান রাখা যায়। বানাও <code>name=value</code> দিয়ে (= এর দুই পাশে <b>স্পেস নয়</b>) আর ব্যবহার করো <code>$name</code> দিয়ে।"
    ),
    analogy: {
      emoji: "🏷️",
      ...L("Like a jar with a sticker. The sticker is the name (<code>fruit</code>), the thing inside is the value (<code>mango</code>). <code>$fruit</code> means “open the jar and take out what's inside”.",
        "স্টিকার লাগানো একটা বয়ামের মতো। স্টিকার হলো নাম (<code>fruit</code>), ভেতরের জিনিস হলো মান (<code>mango</code>)। <code>$fruit</code> মানে “বয়াম খুলে ভেতরেরটা বের করো”।"),
    },
    diagram: `<div class="vars">
      <div class="varbox"><div class="lid">name</div><div class="body">"Rahim"</div></div>
      <div class="varbox"><div class="lid">age</div><div class="body">15</div></div>
      <div class="varbox"><div class="lid">city</div><div class="body">"Dhaka"</div></div>
    </div>
    <div class="center" style="margin-top:16px"><div class="tree" style="white-space:pre">echo "Hi <span class="h">$name</span>, you are <span class="h">$age</span>"
<span class="c">→ Hi Rahim, you are 15</span></div></div>`,
    caption: L("Each variable is a box with a name and a value", "প্রতিটি ভেরিয়েবল একটা নাম আর মানওয়ালা বাক্স"),
    commands: [
      ["name=\"Rahim\"", "Store a value (no spaces!)", "মান রাখো (স্পেস নয়!)"],
      ["echo $name", "Use the value", "মান ব্যবহার করো"],
      ["read name", "Ask the user to type something", "ইউজারকে কিছু টাইপ করতে বলো"],
      ["read -p \"Q? \" ans", "Ask with a question", "প্রশ্নসহ জিজ্ঞেস করো"],
      ["$((5 + 3))", "Do math", "অঙ্ক করো"],
      ["today=$(date +%A)", "Store a command's output", "কমান্ডের আউটপুট রাখো"],
      ["declare -i n=5", "Integer variable (does math itself)", "পূর্ণসংখ্যা ভেরিয়েবল (নিজেই অঙ্ক করে)"],
      ["readonly PI=3.14", "Constant — can't be changed", "ধ্রুবক — বদলানো যায় না"],
      ["list=(a b c)", "Array — a list of values", "অ্যারে — মানের তালিকা"],
      ["declare -A map", "Associative array (key → value)", "অ্যাসোসিয়েটিভ অ্যারে (কী → মান)"],
      ["export city", "Share a variable with child programs", "ভেরিয়েবল চাইল্ড প্রোগ্রামের সাথে শেয়ার করো"],
    ],
    examples: [
      {
        title: L("Create and use variables", "ভেরিয়েবল বানাও ও ব্যবহার করো"),
        code: `name="Rahim"\nage=15\necho "Hi $name, next year you will be $((age + 1))"`,
        output: `Hi Rahim, next year you will be 16`,
        explain: L("<code>$(( ))</code> does arithmetic. Inside it you can skip the <code>$</code>.", "<code>$(( ))</code> অঙ্ক করে। এর ভেতরে <code>$</code> না দিলেও চলে।"),
      },
      {
        title: L("Double vs single quotes", "ডাবল বনাম সিঙ্গেল কোট"),
        code: `echo "Hello $name"\necho 'Hello $name'`,
        output: `Hello Rahim\nHello $name`,
        explain: L("<b>\"double\"</b> quotes open the box (replace variables). <b>'single'</b> quotes print exactly what you wrote.", "<b>\"ডাবল\"</b> কোট বাক্স খোলে (মান বসায়)। <b>'সিঙ্গেল'</b> কোট হুবহু যা লিখেছ তাই দেখায়।"),
      },
      {
        title: L("Ask the user", "ইউজারকে জিজ্ঞেস করো"),
        code: `read -p "What is your name? " user\necho "Welcome, $user!"`,
        output: `What is your name? Karim\nWelcome, Karim!`,
        explain: L("<code>read</code> waits for typing and stores it in the variable <code>user</code>.", "<code>read</code> টাইপের জন্য অপেক্ষা করে আর সেটা <code>user</code> ভেরিয়েবলে রাখে।"),
      },
      {
        title: L("Save a command's output", "কমান্ডের আউটপুট রাখো"),
        code: `today=$(date +%A)\nfiles=$(ls | wc -l)\necho "Today is $today and I have $files files"`,
        output: `Today is Saturday and I have 4 files`,
        explain: L("<code>$( command )</code> runs the command and gives back its output.", "<code>$( command )</code> কমান্ড চালিয়ে তার আউটপুট ফেরত দেয়।"),
      },
      {
        title: L("Useful date formats", "কাজের তারিখ ফরম্যাট"),
        code: `date +%A    # full day name\ndate +%a    # short day name\ndate +%d    # day of month\ndate +%B    # full month name\ndate +%b    # short month name\ndate +%Y    # year\ndate +%H:%M # hour:minute (24h)\ndate +%F    # year-month-day\ndate "+%A, %d %B %Y"\necho "backup-$(date +%F).txt"`,
        output: `Saturday\nSat\n19\nDecember\nDec\n2026\n10:30\n2026-12-19\nSaturday, 19 December 2026\nbackup-2026-12-19.txt`,
        explain: L(
          "<code>date +FORMAT</code> prints only the parts you ask for. Each <code>%</code> letter is one part. Mix them with your own text inside quotes, like <code>\"+%A, %d %B %Y\"</code>. <code>%F</code> is perfect for file names because it sorts in date order.",
          "<code>date +FORMAT</code> শুধু তুমি যে অংশগুলো চাও সেগুলো দেখায়। প্রতিটি <code>%</code> অক্ষর একটা অংশ। কোটের ভেতরে নিজের লেখার সাথে মেশাতে পারো, যেমন <code>\"+%A, %d %B %Y\"</code>। ফাইলের নামে <code>%F</code> সবচেয়ে ভালো, কারণ এটা তারিখ অনুযায়ী সাজানো থাকে।"
        ),
      },
      {
        title: L("Variable types: text, integer, constant", "ভেরিয়েবলের ধরন: লেখা, পূর্ণসংখ্যা, ধ্রুবক"),
        code: `age=15                # text (string) — the default\necho $age+1\ndeclare -i count=10   # integer\ncount=count+5\necho $count\nreadonly PI=3.14      # constant\nPI=3.15`,
        output: `15+1\n15\nbash: PI: readonly variable`,
        explain: L(
          "Bash has no real types: every variable is <b>text</b> unless you say otherwise. So <code>$age+1</code> just glues “+1” on. <code>declare -i</code> makes an <b>integer</b> variable that does math by itself. <code>readonly</code> makes a <b>constant</b> — trying to change it gives an error. (Usually you'll just use <code>$(( ))</code> for math.)",
          "ব্যাশে আসল কোনো টাইপ নেই: আলাদা করে না বললে প্রতিটি ভেরিয়েবলই <b>লেখা (টেক্সট)</b>। তাই <code>$age+1</code> শুধু “+1” জুড়ে দেয়। <code>declare -i</code> একটা <b>পূর্ণসংখ্যা</b> ভেরিয়েবল বানায় যা নিজেই অঙ্ক করে। <code>readonly</code> একটা <b>ধ্রুবক</b> বানায় — বদলাতে গেলে এরর দেয়। (সাধারণত অঙ্কের জন্য <code>$(( ))</code>-ই ব্যবহার করবে।)"
        ),
      },
      {
        title: L("Arrays: many values in one variable", "অ্যারে: এক ভেরিয়েবলে অনেক মান"),
        code: `fruits=("mango" "banana" "jackfruit")\necho \${fruits[0]}      # first item\necho \${fruits[@]}      # all items\necho \${#fruits[@]}     # how many\nfruits+=("lychee")     # add one\necho \${#fruits[@]}`,
        output: `mango\nmango banana jackfruit\n3\n4`,
        explain: L(
          "An <b>array</b> is a row of boxes under one name. Counting starts at <b>0</b>, so <code>[0]</code> is the first item. <code>[@]</code> means “all”, and a <code>#</code> in front counts them. Always use the curly braces: <code>\${fruits[0]}</code>.",
          "<b>অ্যারে</b> হলো এক নামের নিচে সারি করা অনেকগুলো বাক্স। গোনা শুরু হয় <b>০</b> থেকে, তাই <code>[0]</code> হলো প্রথম আইটেম। <code>[@]</code> মানে “সবগুলো”, আর সামনে <code>#</code> দিলে সংখ্যা গোনে। সবসময় কার্লি ব্রেস দাও: <code>\${fruits[0]}</code>।"
        ),
      },
      {
        title: L("Associative arrays: key → value", "অ্যাসোসিয়েটিভ অ্যারে: কী → মান"),
        code: `declare -A capital\ncapital[Bangladesh]="Dhaka"\ncapital[Japan]="Tokyo"\necho \${capital[Japan]}`,
        output: `Tokyo`,
        explain: L(
          "Like a dictionary: you look things up by a <b>name</b> (key) instead of a number. You must create it with <code>declare -A</code> first. Needs Bash 4 or newer — the old Bash 3 on macOS doesn't have it.",
          "অভিধানের মতো: সংখ্যার বদলে একটা <b>নাম</b> (কী) দিয়ে মান খোঁজো। আগে <code>declare -A</code> দিয়ে বানাতেই হবে। ব্যাশ ৪ বা নতুন লাগবে — ম্যাকের পুরনো ব্যাশ ৩-এ এটা নেই।"
        ),
      },
      {
        title: L("Environment variables", "এনভায়রনমেন্ট ভেরিয়েবল"),
        code: `echo $HOME\necho $USER\necho $PWD\ncity="Dhaka"\nexport city\nbash -c 'echo "Child sees: $city"'`,
        output: `/home/rahim\nrahim\n/home/rahim/practice\nChild sees: Dhaka`,
        explain: L(
          "Bash already has some variables ready for you, written in CAPITALS: <code>$HOME</code> (your home folder), <code>$USER</code> (your name), <code>$PWD</code> (where you are). <code>export</code> turns your own variable into an <b>environment variable</b>, so programs and scripts you start can see it too.",
          "ব্যাশে কিছু ভেরিয়েবল আগে থেকেই তৈরি থাকে, বড় হাতের অক্ষরে লেখা: <code>$HOME</code> (তোমার হোম ফোল্ডার), <code>$USER</code> (তোমার নাম), <code>$PWD</code> (তুমি কোথায় আছ)। <code>export</code> তোমার নিজের ভেরিয়েবলকে <b>এনভায়রনমেন্ট ভেরিয়েবল</b> বানায়, যাতে তুমি যে প্রোগ্রাম বা স্ক্রিপ্ট চালাও সেগুলোও এটা দেখতে পায়।"
        ),
      },
    ],
    tip: L("<code>name = \"Rahim\"</code> ❌ (spaces = error). <code>name=\"Rahim\"</code> ✅. This is the #1 beginner mistake!", "<code>name = \"Rahim\"</code> ❌ (স্পেস = এরর)। <code>name=\"Rahim\"</code> ✅। নতুনদের সবচেয়ে বেশি হওয়া ভুল এটাই!"),
    tasks: [
      L("Store your name and city in variables and print a sentence", "তোমার নাম আর শহর ভেরিয়েবলে রেখে একটা বাক্য প্রিন্ট করো"),
      L("Use <code>read</code> to ask for two numbers and print their sum", "<code>read</code> দিয়ে দুইটা সংখ্যা নিয়ে যোগফল দেখাও"),
      L("Print “There are N files here” using <code>$(ls | wc -l)</code>", "<code>$(ls | wc -l)</code> দিয়ে “এখানে N টা ফাইল আছে” দেখাও"),
      L("Make an array of 3 friends' names, print the second one with <code>${friends[1]}</code>, add one more with <code>+=</code>, and print how many there are", "৩ জন বন্ধুর নাম দিয়ে একটা অ্যারে বানাও, <code>${friends[1]}</code> দিয়ে দ্বিতীয়জনকে দেখাও, <code>+=</code> দিয়ে আরেকজন যোগ করো, তারপর মোট কতজন আছে দেখাও"),
    ],
    quiz: [
      { q: L("Which line is correct?", "কোন লাইনটা সঠিক?"), options: ["x = 5", "x=5", "$x=5"], answer: 1,
        why: L("No spaces, no $ when setting.", "সেট করার সময় স্পেস নয়, $ নয়।") },
      { q: L("echo 'Hi $x' prints…", "echo 'Hi $x' দেখায়…"), options: ["Hi 5", "Hi $x", L("Error", "এরর")], answer: 1,
        why: L("Single quotes don't replace variables.", "সিঙ্গেল কোট ভেরিয়েবল বদলায় না।") },
      { q: L("fruits=(apple mango kiwi) — what does echo ${fruits[1]} print?", "fruits=(apple mango kiwi) — echo ${fruits[1]} কী দেখায়?"), options: ["apple", "mango", "kiwi"], answer: 1,
        why: L("Arrays start counting at 0, so [1] is the second item.", "অ্যারে ০ থেকে গোনে, তাই [1] হলো দ্বিতীয় আইটেম।") },
    ],
  },

  /* ===================== DAY 8 ===================== */
  {
    id: 8, emoji: "🚦", time: "35 min",
    title: L("Making Decisions: if / else", "সিদ্ধান্ত নেওয়া: if / else"),
    intro: L(
      "Scripts can make choices. <code>if</code> checks a condition: if it's true, do this; <code>else</code>, do that. Always end with <code>fi</code> (<i>if</i> written backwards!).",
      "স্ক্রিপ্ট সিদ্ধান্ত নিতে পারে। <code>if</code> একটা শর্ত পরীক্ষা করে: সত্য হলে এটা করো; <code>else</code> হলে ওটা করো। শেষে সবসময় <code>fi</code> (<i>if</i> উল্টো করে!) লিখতে হয়।"
    ),
    analogy: {
      emoji: "☂️",
      ...L("<b>If</b> it is raining, take an umbrella. <b>Else</b>, wear sunglasses. That's all an if-statement is!",
        "<b>যদি</b> বৃষ্টি হয়, ছাতা নাও। <b>নইলে</b> সানগ্লাস পরো। if-স্টেটমেন্ট মানে শুধু এটুকুই!"),
    },
    diagram: `<div class="decision">
      <div class="flow">${node("🎂", "age=20", "বয়স = ২০", "", "#0ea5e9")}</div>
      <div class="arrow" style="transform:rotate(90deg)">➜</div>
      <div class="diamond"><div><span>[ $age -ge 18 ]<br>?</span></div></div>
      <div class="branches">
        <div class="br yes"><div class="lab">✅ YES · হ্যাঁ</div><div class="flow">${node("🗳️", "You can vote", "ভোট দিতে পারবে", "", "#16a34a")}</div></div>
        <div class="br no"><div class="lab">❌ NO · না</div><div class="flow">${node("⏳", "Wait a bit", "আরেকটু অপেক্ষা", "", "#dc2626")}</div></div>
      </div>
    </div>
    <table class="num-table">
      <tr><th>Test</th><th>Meaning · মানে</th></tr>
      <tr><td><code>-eq</code> / <code>-ne</code></td><td>equal / not equal · সমান / সমান নয়</td></tr>
      <tr><td><code>-gt</code> / <code>-lt</code></td><td>greater / less than · বড় / ছোট</td></tr>
      <tr><td><code>-ge</code> / <code>-le</code></td><td>≥ / ≤ · বড় বা সমান / ছোট বা সমান</td></tr>
      <tr><td><code>"$a" = "$b"</code></td><td>text is same · লেখা একই</td></tr>
      <tr><td><code>-f file</code> / <code>-d dir</code></td><td>file / folder exists · ফাইল / ফোল্ডার আছে</td></tr>
    </table>`,
    caption: L("The diamond asks a yes/no question; the answer picks the path", "ডায়মন্ড একটা হ্যাঁ/না প্রশ্ন করে; উত্তর অনুযায়ী পথ বাছাই হয়"),
    commands: [
      ["if [ cond ]; then … fi", "Run only if true", "সত্য হলেই চালাও"],
      ["else", "Otherwise", "নইলে"],
      ["elif [ cond ]", "Else-if: another check", "আরেকটা শর্ত"],
      ["[ space inside ]", "Spaces inside [ ] are required!", "[ ] এর ভেতরে স্পেস লাগবেই!"],
      ["&& / ||", "AND / OR", "এবং / অথবা"],
    ],
    examples: [
      {
        title: L("Can I vote?", "আমি কি ভোট দিতে পারব?"),
        script: "vote.sh",
        code: `#!/bin/bash\nread -p "Your age: " age\n\nif [ $age -ge 18 ]; then\n  echo "You can vote 🗳️"\nelse\n  echo "Wait $((18 - age)) more years ⏳"\nfi`,
        output: `Your age: 15\nWait 3 more years ⏳`,
        explain: L("Save as <code>vote.sh</code>, then run <code>bash vote.sh</code>. Note the spaces: <code>[ $age -ge 18 ]</code>.", "<code>vote.sh</code> নামে সেভ করো, তারপর <code>bash vote.sh</code> চালাও। স্পেস খেয়াল করো: <code>[ $age -ge 18 ]</code>।"),
      },
      {
        title: L("Grades with elif", "elif দিয়ে গ্রেড"),
        script: "grade.sh",
        code: `#!/bin/bash\nread -p "Marks: " m\n\nif [ $m -ge 80 ]; then\n  echo "A+ 🌟"\nelif [ $m -ge 60 ]; then\n  echo "A 👍"\nelif [ $m -ge 33 ]; then\n  echo "Pass ✅"\nelse\n  echo "Fail — try again 💪"\nfi`,
        output: `Marks: 72\nA 👍`,
        explain: L("Bash checks from top to bottom and stops at the first true one.", "ব্যাশ উপর থেকে নিচে দেখে, প্রথম যে শর্ত সত্য সেখানেই থামে।"),
      },
      {
        title: L("Does the file exist?", "ফাইলটা কি আছে?"),
        script: "check.sh",
        code: `#!/bin/bash\nif [ -f "todo.txt" ]; then\n  echo "Found it! 📄"\nelse\n  echo "No todo.txt here"\nfi`,
        output: `Found it! 📄`,
        explain: L("<code>-f</code> checks for a file, <code>-d</code> checks for a folder.", "<code>-f</code> ফাইল আছে কিনা দেখে, <code>-d</code> ফোল্ডার আছে কিনা দেখে।"),
      },
    ],
    tip: L("Shortcut for one-liners: <code>[ -f todo.txt ] && echo yes || echo no</code>", "এক লাইনে লেখার শর্টকাট: <code>[ -f todo.txt ] && echo yes || echo no</code>"),
    tasks: [
      L("Write <code>vote.sh</code> and test with ages 10 and 25", "<code>vote.sh</code> লিখে ১০ আর ২৫ বয়স দিয়ে টেস্ট করো"),
      L("Write a script that says if a number is even or odd (hint: <code>$((n % 2))</code>)", "একটা সংখ্যা জোড় না বিজোড় বলে এমন স্ক্রিপ্ট লেখো (ইঙ্গিত: <code>$((n % 2))</code>)"),
      L("Check if a folder named <code>school</code> exists", "<code>school</code> নামের ফোল্ডার আছে কিনা চেক করো"),
    ],
    quiz: [
      { q: L("How do you close an if block?", "if ব্লক কীভাবে শেষ করো?"), options: ["end", "fi", "done"], answer: 1,
        why: L("fi = if backwards.", "fi = if উল্টো।") },
      { q: L("-gt means…", "-gt মানে…"), options: [L("greater than", "এর চেয়ে বড়"), L("get text", "লেখা নাও"), L("go to", "যাও")], answer: 0,
        why: L("-gt = greater than (>).", "-gt = greater than (>)।") },
    ],
  },

  /* ===================== DAY 9 ===================== */
  {
    id: 9, emoji: "🔁", time: "35 min",
    title: L("Loops: Repeat Without Typing Again", "লুপ: বারবার না লিখে পুনরাবৃত্তি"),
    intro: L(
      "A <b>loop</b> repeats commands. <code>for</code> goes through a list one item at a time. <code>while</code> keeps going as long as a condition is true. Loops end with <code>done</code>.",
      "<b>লুপ</b> কমান্ড বারবার চালায়। <code>for</code> একটা তালিকার প্রতিটি জিনিস একে একে নেয়। <code>while</code> চলতে থাকে যতক্ষণ শর্ত সত্য। লুপ শেষ হয় <code>done</code> দিয়ে।"
    ),
    analogy: {
      emoji: "🏃",
      ...L("A teacher taking attendance: for <b>each</b> student in the list, call the name. That's a <code>for</code> loop. Running laps <b>while</b> you still have energy — that's a <code>while</code> loop.",
        "শিক্ষক হাজিরা নিচ্ছেন: তালিকার <b>প্রতিটি</b> ছাত্রের নাম ডাকো — এটা <code>for</code> লুপ। যতক্ষণ শক্তি আছে <b>ততক্ষণ</b> দৌড়াও — এটা <code>while</code> লুপ।"),
    },
    diagram: `<div class="loop-diagram"><div class="loop-ring">
      <div class="circle"></div>
      <div class="mid">🔁</div>
      <div class="pt" style="left:50%;top:10%"><b>1. take next item</b><br><span class="t-bn">পরের আইটেম নাও</span></div>
      <div class="pt" style="left:88%;top:50%"><b>2. run body</b><br><span class="t-bn">কাজটা করো</span></div>
      <div class="pt" style="left:50%;top:90%"><b>3. any left?</b><br><span class="t-bn">আর বাকি আছে?</span></div>
      <div class="pt" style="left:12%;top:50%"><b>yes → repeat</b><br><span class="t-bn">হ্যাঁ → আবার</span><br><b>no → done</b></div>
    </div></div>`,
    caption: L("A loop goes round and round until the list is empty (or condition is false)", "তালিকা শেষ না হওয়া (বা শর্ত মিথ্যা না হওয়া) পর্যন্ত লুপ ঘুরতে থাকে"),
    commands: [
      ["for x in a b c; do … done", "Loop over a list", "তালিকার উপর লুপ"],
      ["for i in {1..5}", "Numbers 1 to 5", "১ থেকে ৫ পর্যন্ত সংখ্যা"],
      ["for f in *.txt", "Every .txt file", "প্রতিটি .txt ফাইল"],
      ["while [ cond ]; do … done", "Repeat while true", "সত্য থাকা পর্যন্ত চালাও"],
      ["break / continue", "Stop loop / skip to next", "লুপ থামাও / পরেরটায় যাও"],
    ],
    examples: [
      {
        title: L("Loop over a list", "তালিকার উপর লুপ"),
        script: "fruits.sh",
        code: `#!/bin/bash\nfor fruit in mango jackfruit lychee; do\n  echo "I love $fruit 🍈"\ndone`,
        output: `I love mango 🍈\nI love jackfruit 🍈\nI love lychee 🍈`,
        explain: L("Each turn, <code>fruit</code> holds the next word from the list.", "প্রতি বার <code>fruit</code> তালিকার পরের শব্দটা ধরে রাখে।"),
      },
      {
        title: L("Multiplication table", "নামতা"),
        script: "table.sh",
        code: `#!/bin/bash\nn=7\nfor i in {1..10}; do\n  echo "$n x $i = $((n * i))"\ndone`,
        output: `7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n...\n7 x 10 = 70`,
        explain: L("<code>{1..10}</code> makes the numbers 1 to 10 for you.", "<code>{1..10}</code> তোমার জন্য ১ থেকে ১০ পর্যন্ত সংখ্যা বানায়।"),
      },
      {
        title: L("Countdown with while", "while দিয়ে কাউন্টডাউন"),
        script: "countdown.sh",
        code: `#!/bin/bash\ncount=5\nwhile [ $count -gt 0 ]; do\n  echo "$count..."\n  count=$((count - 1))\n  sleep 1\ndone\necho "🚀 Liftoff!"`,
        output: `5...\n4...\n3...\n2...\n1...\n🚀 Liftoff!`,
        explain: L("We must change <code>count</code> each time, or the loop never ends (infinite loop!). Escape with <kbd>Ctrl</kbd>+<kbd>C</kbd>.", "প্রতিবার <code>count</code> বদলাতেই হবে, নইলে লুপ কখনো থামবে না (অসীম লুপ!)। বের হতে <kbd>Ctrl</kbd>+<kbd>C</kbd>।"),
      },
      {
        title: L("Real use: back up all .txt files", "বাস্তব ব্যবহার: সব .txt ফাইলের ব্যাকআপ"),
        script: "backup.sh",
        code: `#!/bin/bash\nmkdir -p backup\nfor f in *.txt; do\n  cp "$f" "backup/$f.bak"\n  echo "Saved $f"\ndone`,
        output: `Saved diary.txt\nSaved fruits.txt\nSaved todo.txt`,
        explain: L("This is where Bash shines: 1 file or 1,000 files — same 4 lines!", "এখানেই ব্যাশের জাদু: ১টা ফাইল হোক বা ১০০০টা — একই ৪ লাইন!"),
      },
    ],
    tip: L("Always put <code>\"$f\"</code> in double quotes — file names with spaces will then work correctly.", "সবসময় <code>\"$f\"</code> ডাবল কোটের ভেতরে রাখো — তাহলে স্পেসওয়ালা ফাইলের নামও ঠিকমতো কাজ করবে।"),
    tasks: [
      L("Print the names of 5 friends using a for loop", "for লুপ দিয়ে ৫ জন বন্ধুর নাম প্রিন্ট করো"),
      L("Print the table of any number the user types (use <code>read</code>)", "ইউজার যে সংখ্যা দেয় তার নামতা দেখাও (<code>read</code> ব্যবহার করো)"),
      L("Sum the numbers 1 to 100 with a loop (answer: 5050)", "লুপ দিয়ে ১ থেকে ১০০ পর্যন্ত যোগ করো (উত্তর: ৫০৫০)"),
    ],
    quiz: [
      { q: L("Which word ends a loop?", "কোন শব্দ দিয়ে লুপ শেষ হয়?"), options: ["fi", "done", "stop"], answer: 1,
        why: L("Loops end with done.", "লুপ শেষ হয় done দিয়ে।") },
      { q: L("{1..3} becomes…", "{1..3} হয়ে যায়…"), options: ["1 3", "1 2 3", "1..3"], answer: 1,
        why: L("Brace expansion creates the full range.", "ব্রেস এক্সপ্যানশন পুরো রেঞ্জ বানায়।") },
    ],
  },

  /* ===================== DAY 10 ===================== */
  {
    id: 10, emoji: "🏆", time: "45 min",
    title: L("Functions & Your First Real Script", "ফাংশন আর তোমার প্রথম আসল স্ক্রিপ্ট"),
    intro: L(
      "A <b>function</b> is a mini-program with a name — write it once, use it many times. Today you'll put everything together into a real, useful script.",
      "<b>ফাংশন</b> হলো নামওয়ালা একটা ছোট প্রোগ্রাম — একবার লেখো, বহুবার ব্যবহার করো। আজ তুমি সবকিছু মিলিয়ে একটা আসল, কাজের স্ক্রিপ্ট বানাবে।"
    ),
    analogy: {
      emoji: "🍳",
      ...L("A function is a recipe card. You write “make_tea” once. Later you just say <code>make_tea</code> and all the steps happen. Arguments (<code>$1</code>, <code>$2</code>) are the ingredients you hand over.",
        "ফাংশন হলো একটা রেসিপি কার্ড। “make_tea” একবার লেখো। পরে শুধু <code>make_tea</code> বললেই সব ধাপ হয়ে যায়। আর্গুমেন্ট (<code>$1</code>, <code>$2</code>) হলো যে উপকরণ তুমি দাও।"),
    },
    diagram: `<div class="stack">
      <div class="row" style="background:#0f172a"><span>#!/bin/bash</span><small>1 · shebang: use bash · ব্যাশ দিয়ে চালাও</small></div>
      <div class="row" style="background:#64748b"><span># comment</span><small>2 · notes for humans · মানুষের জন্য নোট</small></div>
      <div class="row" style="background:#0ea5e9"><span>name="Rahim"</span><small>3 · variables · ভেরিয়েবল</small></div>
      <div class="row" style="background:#6366f1"><span>greet() { … }</span><small>4 · functions · ফাংশন</small></div>
      <div class="row" style="background:#16a34a"><span>greet "$1"</span><small>5 · main code · মূল কোড</small></div>
    </div>
    <div class="flow" style="margin-top:18px">${node("✍️", "Write", "লেখো", "nano hello.sh", "#0ea5e9")}${arrow()}${node("🔓", "Allow", "অনুমতি দাও", "chmod +x", "#f59e0b")}${arrow()}${node("▶️", "Run", "চালাও", "./hello.sh", "#16a34a")}</div>`,
    caption: L("The shape of a good script, and the 3 steps to run it", "একটা ভালো স্ক্রিপ্টের গঠন, আর চালানোর ৩টি ধাপ"),
    commands: [
      ["name() { … }", "Define a function", "ফাংশন বানাও"],
      ["name arg1 arg2", "Call it with arguments", "আর্গুমেন্টসহ ডাকো"],
      ["$1 $2 …", "1st, 2nd argument", "১ম, ২য় আর্গুমেন্ট"],
      ["$#", "How many arguments", "কয়টা আর্গুমেন্ট"],
      ["local x=1", "Variable only inside the function", "শুধু ফাংশনের ভেতরের ভেরিয়েবল"],
      ["exit 0 / exit 1", "Finish: success / error", "শেষ: সফল / ভুল"],
    ],
    examples: [
      {
        title: L("A simple function", "একটা সহজ ফাংশন"),
        script: "greet.sh",
        code: `#!/bin/bash\ngreet() {\n  echo "Assalamu alaikum, $1! 👋"\n}\n\ngreet "Rahim"\ngreet "Fatima"`,
        output: `Assalamu alaikum, Rahim! 👋\nAssalamu alaikum, Fatima! 👋`,
        explain: L("Inside a function, <code>$1</code> is the first thing you pass to it.", "ফাংশনের ভেতরে <code>$1</code> হলো যেটা তুমি প্রথমে পাঠাও।"),
      },
      {
        title: L("A function that calculates", "হিসাব করে এমন ফাংশন"),
        script: "area.sh",
        code: `#!/bin/bash\narea() {\n  local w=$1\n  local h=$2\n  echo $((w * h))\n}\n\nresult=$(area 5 4)\necho "Room area: $result sq ft"`,
        output: `Room area: 20 sq ft`,
        explain: L("The function <code>echo</code>s its answer, and <code>$( )</code> catches it into <code>result</code>.", "ফাংশন উত্তরটা <code>echo</code> করে, আর <code>$( )</code> সেটা ধরে <code>result</code> এ রাখে।"),
      },
      {
        title: L("🏆 Final project: a Todo manager", "🏆 শেষ প্রজেক্ট: টুডু ম্যানেজার"),
        script: "todo.sh",
        code: `#!/bin/bash\n# todo.sh — a tiny to-do list manager\nFILE="$HOME/todo.txt"\ntouch "$FILE"\n\nadd()  { echo "$1" >> "$FILE"; echo "✅ Added: $1"; }\nlist() { echo "📋 Your tasks:"; cat -n "$FILE"; }\ndone_task() {\n  sed -i "$1d" "$FILE"\n  echo "🎉 Task $1 done!"\n}\n\nif [ $# -eq 0 ]; then\n  echo "Usage: ./todo.sh add \\"task\\" | list | done N"\n  exit 1\nfi\n\nif [ "$1" = "add" ]; then\n  add "$2"\nelif [ "$1" = "list" ]; then\n  list\nelif [ "$1" = "done" ]; then\n  done_task "$2"\nelse\n  echo "Unknown command: $1"\nfi`,
        output: `$ ./todo.sh add "Learn Bash"\n✅ Added: Learn Bash\n$ ./todo.sh add "Drink water"\n✅ Added: Drink water\n$ ./todo.sh list\n📋 Your tasks:\n     1\tLearn Bash\n     2\tDrink water\n$ ./todo.sh done 1\n🎉 Task 1 done!`,
        explain: L(
          "Uses everything: variables, functions, arguments (<code>$1</code>, <code>$#</code>), if/elif, redirection (<code>&gt;&gt;</code>). <code>cat -n</code> adds line numbers, <code>sed -i \"2d\"</code> deletes line 2.",
          "সবকিছু ব্যবহার হয়েছে: ভেরিয়েবল, ফাংশন, আর্গুমেন্ট (<code>$1</code>, <code>$#</code>), if/elif, রিডাইরেকশন (<code>&gt;&gt;</code>)। <code>cat -n</code> লাইন নম্বর দেয়, <code>sed -i \"2d\"</code> ২ নম্বর লাইন মুছে দেয়।"
        ),
      },
    ],
    tip: L("Add <code>set -e</code> under the shebang so the script stops at the first error. And run <code>bash -x script.sh</code> to see each line as it runs — a great debugger!", "শেবাং এর নিচে <code>set -e</code> দাও, তাহলে প্রথম এররেই স্ক্রিপ্ট থামবে। আর <code>bash -x script.sh</code> চালালে প্রতিটি লাইন চলার সময় দেখা যাবে — দারুণ ডিবাগার!"),
    tasks: [
      L("Write a <code>greet</code> function and call it 3 times", "একটা <code>greet</code> ফাংশন লিখে ৩ বার ডাকো"),
      L("Type in <code>todo.sh</code>, <code>chmod +x</code> it, add 3 tasks, list them, finish one", "<code>todo.sh</code> লেখো, <code>chmod +x</code> দাও, ৩টা কাজ যোগ করো, দেখো, একটা শেষ করো"),
      L("Bonus: add a <code>clear</code> command that empties the list", "বোনাস: একটা <code>clear</code> কমান্ড যোগ করো যা তালিকা খালি করে"),
    ],
    quiz: [
      { q: L("Inside a function, $1 is…", "ফাংশনের ভেতরে $1 হলো…"), options: [L("the first argument", "প্রথম আর্গুমেন্ট"), L("one dollar", "এক টাকা"), L("line 1", "লাইন ১")], answer: 0,
        why: L("$1, $2… are the arguments in order.", "$1, $2… ক্রমানুসারে আর্গুমেন্ট।") },
      { q: L("What must the first line of a script be?", "স্ক্রিপ্টের প্রথম লাইন কী হওয়া উচিত?"), options: ["#!/bin/bash", "// bash", "start bash"], answer: 0,
        why: L("The shebang tells the system to use bash.", "শেবাং সিস্টেমকে বলে bash দিয়ে চালাতে।") },
    ],
  },

  /* ===================== DAY 11 (BONUS) ===================== */
  {
    id: 11, emoji: "✂️", time: "45 min", bonus: true,
    title: L("sed — the Stream Editor", "sed — লিনাক্সের স্ট্রিম এডিটর"),
    intro: L(
      "<b>sed</b> is Linux's <b>Stream Editor</b>. It reads text <b>one line at a time</b>, changes it the way you tell it, and prints the result. You can find-and-replace words, print only some lines, or delete lines — all without opening the file in an editor.",
      "<b>sed</b> হলো Linux-এর একটি <b>Stream Editor (স্ট্রিম এডিটর)</b>। এটা লেখা <b>একবারে এক লাইন</b> করে পড়ে, তুমি যেভাবে বলো সেভাবে বদলায়, তারপর ফলাফল দেখায়। এডিটরে ফাইল না খুলেই তুমি শব্দ খুঁজে বদলাতে, শুধু কিছু লাইন দেখাতে বা লাইন মুছে ফেলতে পারো।"
    ),
    analogy: {
      emoji: "🤖",
      ...L("Imagine a proof-reading robot on a conveyor belt. Each line of your letter rolls past, the robot fixes the words you told it to, and hands you a <b>corrected copy</b>. Your original letter stays untouched — unless you say <code>-i</code> (“fix the original”).",
        "কল্পনা করো কনভেয়র বেল্টের পাশে একটা প্রুফ-রিডিং রোবট। তোমার চিঠির প্রতিটি লাইন একে একে যায়, রোবট তোমার বলা শব্দগুলো ঠিক করে আর তোমাকে একটা <b>সংশোধিত কপি</b> দেয়। আসল চিঠি যেমন ছিল তেমনই থাকে — যদি না তুমি <code>-i</code> বলো (“আসলটাই ঠিক করো”)।"),
    },
    setup: L(
      "<b>Which sed?</b> Linux, WSL and Git Bash have <b>GNU sed</b> — every example here works there. macOS has an older <b>BSD sed</b>: most commands are the same, but for <code>-i</code> write <code>sed -i '' 's/a/b/' file</code>.",
      "<b>কোন sed?</b> লিনাক্স, WSL আর Git Bash-এ আছে <b>GNU sed</b> — এখানের সব উদাহরণ সেখানে চলবে। ম্যাকে আছে পুরনো <b>BSD sed</b>: বেশিরভাগ কমান্ড একই, শুধু <code>-i</code> এর জন্য লেখো <code>sed -i '' 's/a/b/' file</code>।"
    ),
    diagram: `<div class="sed-anatomy">
      <div class="part"><div class="tok" style="--c:#0f172a">sed</div><small>the tool<span class="t-bn">টুল</span></small></div>
      <div class="part"><div class="tok q">'</div></div>
      <div class="part"><div class="tok" style="--c:#6366f1">s</div><small>substitute<span class="t-bn">বদলাও</span></small></div>
      <div class="part"><div class="tok sep">/</div></div>
      <div class="part"><div class="tok" style="--c:#dc2626">cat</div><small>find this<span class="t-bn">এটা খোঁজো</span></small></div>
      <div class="part"><div class="tok sep">/</div></div>
      <div class="part"><div class="tok" style="--c:#16a34a">dog</div><small>put this<span class="t-bn">এটা বসাও</span></small></div>
      <div class="part"><div class="tok sep">/</div></div>
      <div class="part"><div class="tok" style="--c:#f59e0b">g</div><small>every match<span class="t-bn">সবগুলো</span></small></div>
      <div class="part"><div class="tok q">'</div></div>
      <div class="part"><div class="tok" style="--c:#0ea5e9">pets.txt</div><small>input file<span class="t-bn">ইনপুট ফাইল</span></small></div>
    </div>
    <div class="sed-stream">
      <div class="sed-col"><div class="sed-head">📄 pets.txt</div>
        <div class="ln" style="--d:0s">my cat is cute</div>
        <div class="ln" style="--d:.4s">a cat and a cat</div>
        <div class="ln" style="--d:.8s">I love fish</div></div>
      <div class="sed-machine"><div class="gear">⚙️</div><b>sed</b><code>s/cat/dog/g</code><small>line by line<span class="t-bn">লাইন ধরে ধরে</span></small></div>
      <div class="sed-col"><div class="sed-head">🖥️ output</div>
        <div class="ln out" style="--d:1.2s">my <del>cat</del><ins>dog</ins> is cute</div>
        <div class="ln out" style="--d:1.6s">a <del>cat</del><ins>dog</ins> and a <del>cat</del><ins>dog</ins></div>
        <div class="ln out" style="--d:2s">I love fish</div></div>
    </div>`,
    caption: L("Lines stream in, sed edits each one, and the changed copy streams out. pets.txt itself is not changed.", "লাইনগুলো ঢোকে, sed প্রতিটা বদলায়, বদলানো কপি বেরিয়ে আসে। pets.txt নিজে বদলায় না।"),
    commands: [
      ["sed 's/old/new/' file", "Replace the first match on each line", "প্রতি লাইনের প্রথম মিল বদলাও"],
      ["sed 's/old/new/g' file", "Replace every match (g = global)", "সব মিল বদলাও (g = গ্লোবাল)"],
      ["sed 's/old/new/I' file", "Replace, ignoring UPPER/lower case", "বড়/ছোট হাতের অক্ষর না দেখে বদলাও"],
      ["sed -n '2p' file", "Print only line 2", "শুধু ২ নম্বর লাইন দেখাও"],
      ["sed -n '2,4p' file", "Print lines 2 to 4", "২ থেকে ৪ নম্বর লাইন দেখাও"],
      ["sed -n '/word/p' file", "Print lines that contain a word", "যে লাইনে শব্দটা আছে সেটা দেখাও"],
      ["sed '3d' file", "Delete line 3 (from the output)", "৩ নম্বর লাইন বাদ দাও (আউটপুট থেকে)"],
      ["sed '/^$/d' file", "Delete empty lines", "খালি লাইন বাদ দাও"],
      ["sed -e '...' -e '...'", "Do several edits in one go", "একবারে কয়েকটা এডিট করো"],
      ["sed -i.bak 's/a/b/' file", "Change the real file (keep a backup)", "আসল ফাইল বদলাও (ব্যাকআপ রেখে)"],
    ],
    examples: [
      {
        title: L("Your first replace: one vs all", "প্রথম রিপ্লেস: একটা বনাম সবগুলো"),
        code: `echo "cat and cat and cat" | sed 's/cat/dog/'\necho "cat and cat and cat" | sed 's/cat/dog/g'`,
        output: `dog and cat and cat\ndog and dog and dog`,
        explain: L(
          "Without <code>g</code>, sed changes only the <b>first</b> match on each line. Add <code>g</code> (global) to change <b>all</b> of them.",
          "<code>g</code> ছাড়া sed প্রতি লাইনের শুধু <b>প্রথম</b> মিলটা বদলায়। <b>সবগুলো</b> বদলাতে <code>g</code> (গ্লোবাল) যোগ করো।"
        ),
      },
      {
        title: L("Make a practice file", "অনুশীলনের ফাইল বানাও"),
        code: `printf "apple 50\\nmango 120\\n# sale ends Friday\\napple juice 80\\n\\nbanana 30\\n" > shop.txt\ncat -n shop.txt`,
        output: `     1\tapple 50\n     2\tmango 120\n     3\t# sale ends Friday\n     4\tapple juice 80\n     5\t\n     6\tbanana 30`,
        explain: L(
          "A small price list to play with. <code>cat -n</code> shows line numbers, which helps for the next examples. Notice line 3 is a comment and line 5 is empty.",
          "খেলার জন্য একটা ছোট দামের তালিকা। <code>cat -n</code> লাইন নম্বর দেখায়, পরের উদাহরণগুলোতে কাজে লাগবে। খেয়াল করো, ৩ নম্বর লাইন একটা কমেন্ট আর ৫ নম্বর লাইন খালি।"
        ),
      },
      {
        title: L("Print only the lines you want", "শুধু দরকারি লাইন দেখাও"),
        code: `sed -n '2p' shop.txt\nsed -n '1,3p' shop.txt\nsed -n '/apple/p' shop.txt`,
        output: `mango 120\napple 50\nmango 120\n# sale ends Friday\napple 50\napple juice 80`,
        explain: L(
          "<code>-n</code> means “stay quiet”, and <code>p</code> means “print this one”. Together they show only what you pick: a line number, a range like <code>1,3</code>, or every line matching <code>/apple/</code> (just like <code>grep</code>).",
          "<code>-n</code> মানে “চুপ থাকো”, আর <code>p</code> মানে “এটা দেখাও”। একসাথে এরা শুধু তোমার বাছাই করাটা দেখায়: একটা লাইন নম্বর, <code>1,3</code> এর মতো রেঞ্জ, অথবা <code>/apple/</code> মেলে এমন সব লাইন (ঠিক <code>grep</code> এর মতো)।"
        ),
      },
      {
        title: L("Delete comments and empty lines", "কমেন্ট আর খালি লাইন মুছে ফেলো"),
        code: `sed -e '/^#/d' -e '/^$/d' shop.txt`,
        output: `apple 50\nmango 120\napple juice 80\nbanana 30`,
        explain: L(
          "<code>d</code> deletes a line. <code>^#</code> means “starts with #”, and <code>^$</code> means “starts and ends straight away” — an empty line. Each <code>-e</code> adds one more edit.",
          "<code>d</code> লাইন মুছে ফেলে। <code>^#</code> মানে “# দিয়ে শুরু”, আর <code>^$</code> মানে “শুরু হয়েই শেষ” — অর্থাৎ খালি লাইন। প্রতিটি <code>-e</code> একটা করে এডিট যোগ করে।"
        ),
      },
      {
        title: L("Replace only on one line", "শুধু একটা লাইনে বদলাও"),
        code: `sed '3s/Friday/Sunday/' shop.txt`,
        output: `apple 50\nmango 120\n# sale ends Sunday\napple juice 80\n\nbanana 30`,
        explain: L(
          "Put a line number (or <code>/pattern/</code>) in front of <code>s</code> and sed only edits matching lines. Here only line 3 changes.",
          "<code>s</code> এর সামনে একটা লাইন নম্বর (বা <code>/pattern/</code>) দিলে sed শুধু সেই লাইনগুলো বদলায়। এখানে শুধু ৩ নম্বর লাইন বদলেছে।"
        ),
      },
      {
        title: L("Change the real file with -i", "-i দিয়ে আসল ফাইল বদলাও"),
        code: `sed -i.bak 's/mango/MANGO/' shop.txt\nhead -2 shop.txt\nls shop.txt*`,
        output: `apple 50\nMANGO 120\nshop.txt\nshop.txt.bak`,
        explain: L(
          "Until now sed only <b>printed</b> a changed copy. <code>-i</code> edits the file <b>itself</b>. <code>-i.bak</code> also saves the old version as <code>shop.txt.bak</code> — a safety net if you make a mistake.",
          "এতক্ষণ sed শুধু বদলানো কপি <b>দেখাচ্ছিল</b>। <code>-i</code> ফাইলটাকেই <b>সত্যি সত্যি</b> বদলায়। <code>-i.bak</code> পুরনো ভার্সনটা <code>shop.txt.bak</code> নামে রেখেও দেয় — ভুল হলে বাঁচার উপায়।"
        ),
      },
      {
        title: L("Handy tricks: other separators and &", "কাজের কৌশল: অন্য সেপারেটর আর &"),
        code: `echo "/home/rahim/docs" | sed 's|/home/rahim|~|'\necho "price 50" | sed 's/[0-9][0-9]*/৳&/'\ndate +%F | sed 's|-|/|g'`,
        output: `~/docs\nprice ৳50\n2026/12/19`,
        explain: L(
          "When the text has slashes (like folder paths), use another separator such as <code>|</code>. In the replacement, <code>&amp;</code> means “whatever was found” — here it puts ৳ in front of the number. The last line reuses <code>date</code> from Day 7.",
          "লেখায় স্ল্যাশ থাকলে (যেমন ফোল্ডারের পাথ) <code>|</code> এর মতো অন্য সেপারেটর ব্যবহার করো। রিপ্লেসমেন্টে <code>&amp;</code> মানে “যেটা পাওয়া গেছে” — এখানে সংখ্যার সামনে ৳ বসিয়েছে। শেষ লাইনে দিন ৭-এর <code>date</code> আবার কাজে লাগানো হয়েছে।"
        ),
      },
    ],
    tip: L(
      "<b>Test first, then save.</b> Run your sed command <b>without</b> <code>-i</code> and check the output. Only when it looks right, add <code>-i.bak</code>. A wrong <code>-i</code> changes your file at once — there's no undo!",
      "<b>আগে পরীক্ষা, পরে সেভ।</b> sed কমান্ডটা আগে <code>-i</code> <b>ছাড়া</b> চালিয়ে আউটপুট দেখো। ঠিক মনে হলে তবেই <code>-i.bak</code> যোগ করো। ভুল <code>-i</code> সাথে সাথে ফাইল বদলে দেয় — কোনো আনডু নেই!"
    ),
    tasks: [
      L("Use <code>echo</code> and <code>sed</code> to turn “I like tea, tea is good” into “I like coffee, coffee is good”", "<code>echo</code> আর <code>sed</code> দিয়ে “I like tea, tea is good” কে “I like coffee, coffee is good” বানাও"),
      L("Print only lines 2 to 4 of <code>shop.txt</code>", "<code>shop.txt</code> এর শুধু ২ থেকে ৪ নম্বর লাইন দেখাও"),
      L("Remove comment and empty lines from <code>shop.txt</code> and save the result into <code>clean.txt</code> with <code>&gt;</code>", "<code>shop.txt</code> থেকে কমেন্ট আর খালি লাইন বাদ দিয়ে ফলাফল <code>&gt;</code> দিয়ে <code>clean.txt</code> এ সেভ করো"),
      L("With <code>-i.bak</code>, change “banana” to “kola” in <code>shop.txt</code>, then check the backup file exists", "<code>-i.bak</code> দিয়ে <code>shop.txt</code> এ “banana” কে “kola” বানাও, তারপর ব্যাকআপ ফাইল আছে কিনা দেখো"),
    ],
    quiz: [
      { q: L("What does the g in s/cat/dog/g do?", "s/cat/dog/g তে g কী করে?"),
        options: [L("Changes only the first cat", "শুধু প্রথম cat বদলায়"), L("Changes every cat on the line", "লাইনের সব cat বদলায়"), L("Goes to the next file", "পরের ফাইলে যায়")], answer: 1,
        why: L("g means global: every match on the line, not just the first.", "g মানে গ্লোবাল: শুধু প্রথমটা নয়, লাইনের সব মিল।") },
      { q: L("Which command deletes empty lines?", "কোন কমান্ড খালি লাইন মুছে ফেলে?"), options: ["sed 's/^$//'", "sed -n '$p'", "sed '/^$/d'"], answer: 2,
        why: L("/^$/ matches an empty line, and d deletes it.", "/^$/ খালি লাইন মেলায়, আর d সেটা মুছে ফেলে।") },
      { q: L("You run sed 's/a/b/' notes.txt without -i. What happens to notes.txt?", "-i ছাড়া sed 's/a/b/' notes.txt চালালে notes.txt এর কী হয়?"),
        options: [L("Nothing — sed only prints a changed copy", "কিছুই না — sed শুধু বদলানো কপি দেখায়"), L("It is changed", "এটা বদলে যায়"), L("It is deleted", "এটা মুছে যায়")], answer: 0,
        why: L("Without -i, sed never touches the file. Use -i (or > newfile) to save.", "-i ছাড়া sed ফাইলে হাত দেয় না। সেভ করতে -i (বা > newfile) ব্যবহার করো।") },
    ],
  },

  /* ===================== DAY 12 (BONUS) ===================== */
  {
    id: 12, emoji: "📊", time: "50 min", bonus: true,
    title: L("awk — Work with Columns", "awk — কলাম নিয়ে কাজ"),
    intro: L(
      "<b>awk</b> reads text line by line, just like sed — but it also <b>cuts every line into columns</b> (called <b>fields</b>). The first word is <code>$1</code>, the second is <code>$2</code>, and so on. So you can pick columns, filter rows, and even add up numbers, like a tiny spreadsheet in your terminal.",
      "<b>awk</b> sed এর মতোই লাইন ধরে ধরে লেখা পড়ে — তবে এটা <b>প্রতিটি লাইনকে কলামে কেটে নেয়</b> (এদের বলে <b>ফিল্ড</b>)। প্রথম শব্দ <code>$1</code>, দ্বিতীয়টা <code>$2</code>, এভাবে চলে। তাই তুমি কলাম বেছে নিতে, সারি ফিল্টার করতে, এমনকি সংখ্যা যোগ করতেও পারো — যেন টার্মিনালের ভেতরে একটা ছোট্ট স্প্রেডশিট।"
    ),
    analogy: {
      emoji: "📝",
      ...L("Think of a teacher with the class result sheet. For each row, the teacher checks the marks column and reads out the name if it's above 80. At the end, the teacher adds everything up and announces the class average. That's exactly what awk does: <b>check a condition, act on the row, and sum up at the END</b>.",
        "রেজাল্ট শিট হাতে একজন শিক্ষকের কথা ভাবো। প্রতিটি সারিতে তিনি নম্বরের কলাম দেখেন; ৮০-র বেশি হলে নামটা পড়ে শোনান। শেষে সব যোগ করে ক্লাসের গড় ঘোষণা করেন। awk ঠিক এটাই করে: <b>শর্ত দেখে, সারির উপর কাজ করে, আর শেষে (END) হিসাব মেলায়</b>।"),
    },
    setup: L(
      "<b>grep, sed or awk?</b> <b>grep</b> finds lines, <b>sed</b> changes lines, <b>awk</b> works with <b>columns</b> and numbers. Every example here uses standard awk, so it works the same on Linux, Git Bash, WSL and macOS.",
      "<b>grep, sed না awk?</b> <b>grep</b> লাইন খোঁজে, <b>sed</b> লাইন বদলায়, <b>awk</b> কাজ করে <b>কলাম</b> আর সংখ্যা নিয়ে। এখানের সব উদাহরণ সাধারণ awk দিয়ে লেখা, তাই লিনাক্স, Git Bash, WSL আর ম্যাকে একইভাবে চলবে।"
    ),
    diagram: `<div class="sed-anatomy">
      <div class="part"><div class="tok" style="--c:#0f172a">awk</div><small>the tool<span class="t-bn">টুল</span></small></div>
      <div class="part"><div class="tok q">'</div></div>
      <div class="part"><div class="tok" style="--c:#f59e0b">$3 &gt; 80</div><small>which rows (pattern)<span class="t-bn">কোন সারি (শর্ত)</span></small></div>
      <div class="part"><div class="tok" style="--c:#6366f1">{ print $1 }</div><small>what to do (action)<span class="t-bn">কী করবে (কাজ)</span></small></div>
      <div class="part"><div class="tok q">'</div></div>
      <div class="part"><div class="tok" style="--c:#0ea5e9">marks.txt</div><small>input file<span class="t-bn">ইনপুট ফাইল</span></small></div>
    </div>
    <div class="awk-flow">
      <div class="awk-table">
        <div class="sed-head">📄 marks.txt</div>
        <table>
          <tr><th>$1</th><th>$2</th><th>$3</th></tr>
          <tr class="hit" style="--d:0s"><td class="pick">Rahim</td><td>Math</td><td class="test">85 ✔</td></tr>
          <tr style="--d:.3s"><td>Karim</td><td>Science</td><td class="test">72 ✘</td></tr>
          <tr class="hit" style="--d:.6s"><td class="pick">Sadia</td><td>Math</td><td class="test">91 ✔</td></tr>
          <tr style="--d:.9s"><td>Nusrat</td><td>English</td><td class="test">64 ✘</td></tr>
        </table>
        <div class="awk-legend"><span><b>$0</b> = whole line · পুরো লাইন</span><span><b>NR</b> = line number · লাইন নম্বর</span><span><b>NF</b> = number of fields · কলাম সংখ্যা</span></div>
      </div>
      <div class="sed-machine"><div class="gear">⚙️</div><b>awk</b><code>$3 &gt; 80</code><small>is it true?<span class="t-bn">শর্ত সত্যি?</span></small></div>
      <div class="sed-col"><div class="sed-head">🖥️ output</div>
        <div class="ln out" style="--d:1.2s">Rahim</div>
        <div class="ln out" style="--d:1.6s">Sadia</div></div>
    </div>`,
    caption: L("awk splits each line into $1, $2, $3… If the pattern is true for a row, the action runs on it.", "awk প্রতিটি লাইনকে $1, $2, $3… তে ভাগ করে। কোনো সারিতে শর্ত সত্যি হলে সেই সারিতে কাজটা চলে।"),
    commands: [
      ["awk '{print $1}' file", "Print the 1st column", "১ম কলাম দেখাও"],
      ["awk '{print $1, $3}' file", "Print columns 1 and 3", "১ আর ৩ নম্বর কলাম দেখাও"],
      ["awk '{print $NF}' file", "Print the last column", "শেষ কলাম দেখাও"],
      ["awk '$3 > 80' file", "Show rows where column 3 > 80", "যেসব সারিতে ৩য় কলাম > ৮০"],
      ["awk '$2 == \"Math\"' file", "Show rows where column 2 is Math", "যেসব সারিতে ২য় কলাম Math"],
      ["awk '/word/' file", "Show lines containing a word", "যে লাইনে শব্দটা আছে"],
      ["awk -F, '{print $2}' file.csv", "Use comma as the separator", "কমাকে সেপারেটর হিসেবে নাও"],
      ["NR · NF · $0", "Line number · column count · whole line", "লাইন নম্বর · কলাম সংখ্যা · পুরো লাইন"],
      ["BEGIN { } · END { }", "Run before the first line · after the last", "প্রথম লাইনের আগে · শেষ লাইনের পরে চালাও"],
      ["awk '{s += $3} END {print s}'", "Add up a column", "একটা কলামের যোগফল"],
    ],
    examples: [
      {
        title: L("Make a practice file", "অনুশীলনের ফাইল বানাও"),
        code: `printf "Rahim Math 85\\nKarim Science 72\\nSadia Math 91\\nNusrat English 64\\n" > marks.txt\ncat marks.txt`,
        output: `Rahim Math 85\nKarim Science 72\nSadia Math 91\nNusrat English 64`,
        explain: L(
          "A small result sheet: <b>name</b>, <b>subject</b>, <b>marks</b>. Spaces separate the columns, so awk sees 3 fields on every line.",
          "একটা ছোট রেজাল্ট শিট: <b>নাম</b>, <b>বিষয়</b>, <b>নম্বর</b>। স্পেস দিয়ে কলাম আলাদা, তাই awk প্রতি লাইনে ৩টা ফিল্ড দেখে।"
        ),
      },
      {
        title: L("Pick columns", "কলাম বেছে নাও"),
        code: `awk '{print $1}' marks.txt\nawk '{print $1, $3}' marks.txt`,
        output: `Rahim\nKarim\nSadia\nNusrat\nRahim 85\nKarim 72\nSadia 91\nNusrat 64`,
        explain: L(
          "<code>$1</code> is the first column, <code>$3</code> the third. A comma between them prints a space.",
          "<code>$1</code> হলো প্রথম কলাম, <code>$3</code> তৃতীয়। মাঝে কমা দিলে একটা স্পেস বসে।"
        ),
      },
      {
        title: L("Filter rows with a condition", "শর্ত দিয়ে সারি বাছাই করো"),
        code: `awk '$3 > 80' marks.txt\nawk '$2 == "Math" {print $1}' marks.txt`,
        output: `Rahim Math 85\nSadia Math 91\nRahim\nSadia`,
        explain: L(
          "A pattern with no action prints the whole line. Add <code>{ }</code> to choose what to print. Use <code>==</code> to compare (one <code>=</code> would set a value).",
          "কাজ ছাড়া শুধু শর্ত দিলে পুরো লাইন দেখায়। কী দেখাবে বাছতে <code>{ }</code> যোগ করো। তুলনা করতে <code>==</code> লেখো (একটা <code>=</code> মান বসিয়ে দেয়)।"
        ),
      },
      {
        title: L("Line numbers and field counts", "লাইন নম্বর আর কলাম সংখ্যা"),
        code: `awk '{print NR ": " $1 " has " NF " fields"}' marks.txt`,
        output: `1: Rahim has 3 fields\n2: Karim has 3 fields\n3: Sadia has 3 fields\n4: Nusrat has 3 fields`,
        explain: L(
          "<code>NR</code> is the current line number and <code>NF</code> is how many fields the line has. Text in quotes is printed as-is, and things written side by side are joined together.",
          "<code>NR</code> হলো বর্তমান লাইন নম্বর আর <code>NF</code> হলো লাইনে কয়টা ফিল্ড। কোটের ভেতরের লেখা হুবহু ছাপা হয়, আর পাশাপাশি লেখা জিনিসগুলো জোড়া লেগে যায়।"
        ),
      },
      {
        title: L("Total and average with END", "END দিয়ে যোগফল আর গড়"),
        code: `awk '{sum += $3} END {print "Total:", sum, "Average:", sum/NR}' marks.txt`,
        output: `Total: 312 Average: 78`,
        explain: L(
          "The first block runs for <b>every</b> line and keeps adding marks into <code>sum</code>. <code>END</code> runs <b>once</b>, after the last line — by then <code>NR</code> is 4, the number of students.",
          "প্রথম ব্লকটা <b>প্রতিটি</b> লাইনে চলে আর <code>sum</code> এ নম্বর যোগ করতে থাকে। <code>END</code> চলে <b>একবার</b>, শেষ লাইনের পরে — তখন <code>NR</code> হলো ৪, মানে মোট ছাত্রছাত্রী।"
        ),
      },
      {
        title: L("A neat report with BEGIN and printf", "BEGIN আর printf দিয়ে সুন্দর রিপোর্ট"),
        code: `awk 'BEGIN {print "Name    Marks"} {printf "%-7s %5d\\n", $1, $3}' marks.txt`,
        output: `Name    Marks\nRahim      85\nKarim      72\nSadia      91\nNusrat     64`,
        explain: L(
          "<code>BEGIN</code> runs <b>before</b> the first line — perfect for a header. <code>printf</code> lines things up: <code>%-7s</code> is text in 7 spaces (left side), <code>%5d</code> is a number in 5 spaces (right side), and <code>\\n</code> starts a new line.",
          "<code>BEGIN</code> চলে প্রথম লাইনের <b>আগে</b> — হেডারের জন্য দারুণ। <code>printf</code> সারি সমান করে সাজায়: <code>%-7s</code> মানে ৭ ঘরে লেখা (বাম দিকে), <code>%5d</code> মানে ৫ ঘরে সংখ্যা (ডান দিকে), আর <code>\\n</code> নতুন লাইন শুরু করে।"
        ),
      },
      {
        title: L("CSV files: change the separator", "CSV ফাইল: সেপারেটর বদলাও"),
        code: `printf "name,city\\nRahim,Dhaka\\nKarim,Sylhet\\nSadia,Feni\\n" > people.csv\nawk -F, 'NR > 1 {print $1 " lives in " $2}' people.csv`,
        output: `Rahim lives in Dhaka\nKarim lives in Sylhet\nSadia lives in Feni`,
        explain: L(
          "<code>-F,</code> tells awk the columns are separated by <b>commas</b>. <code>NR &gt; 1</code> skips line 1, the header row.",
          "<code>-F,</code> awk কে বলে কলামগুলো <b>কমা</b> দিয়ে আলাদা। <code>NR &gt; 1</code> প্রথম লাইন, মানে হেডারটা বাদ দেয়।"
        ),
      },
      {
        title: L("Count per group with an array", "অ্যারে দিয়ে গ্রুপ ধরে গোনো"),
        code: `awk '{count[$2]++} END {for (s in count) print s, count[s]}' marks.txt | sort`,
        output: `English 1\nMath 2\nScience 1`,
        explain: L(
          "Remember associative arrays from Day 7? awk has them built in. <code>count[$2]++</code> adds 1 to the box named after the subject. At the <code>END</code> a loop prints every box. <code>sort</code> puts them in A→Z order.",
          "দিন ৭-এর অ্যাসোসিয়েটিভ অ্যারে মনে আছে? awk এ এগুলো আগে থেকেই আছে। <code>count[$2]++</code> বিষয়ের নামের বাক্সে ১ যোগ করে। <code>END</code> এ একটা লুপ সব বাক্স দেখায়। <code>sort</code> এগুলোকে A→Z সাজায়।"
        ),
      },
      {
        title: L("awk in a pipe", "পাইপের ভেতরে awk"),
        code: `date +%F | awk -F- '{print $3 "/" $2 "/" $1}'\necho "a b c d e" | awk '{print $NF}'`,
        output: `19/12/2026\ne`,
        explain: L(
          "awk can read from a pipe too. Splitting the date on <code>-</code> turns 2026-12-19 into the Bangladeshi day/month/year style. <code>$NF</code> means “the field number NF” — always the <b>last</b> column.",
          "awk পাইপ থেকেও পড়তে পারে। তারিখকে <code>-</code> দিয়ে ভাগ করলে 2026-12-19 হয়ে যায় বাংলাদেশি দিন/মাস/বছর ধরনে। <code>$NF</code> মানে “NF নম্বর ফিল্ড” — সবসময় <b>শেষ</b> কলাম।"
        ),
      },
    ],
    tip: L(
      "<b>Always use single quotes</b> around an awk program: <code>awk '{print $1}'</code> ✅. With double quotes, Bash replaces <code>$1</code> with its own variable <b>before</b> awk even sees it (remember Day 7?) — <code>awk \"{print $1}\"</code> ❌.",
      "awk প্রোগ্রামের চারপাশে <b>সবসময় সিঙ্গেল কোট</b> দাও: <code>awk '{print $1}'</code> ✅। ডাবল কোট দিলে awk দেখার <b>আগেই</b> ব্যাশ <code>$1</code> কে নিজের ভেরিয়েবল দিয়ে বদলে দেয় (দিন ৭ মনে আছে?) — <code>awk \"{print $1}\"</code> ❌।"
    ),
    tasks: [
      L("Print only the subjects (column 2) from <code>marks.txt</code>", "<code>marks.txt</code> থেকে শুধু বিষয়গুলো (২য় কলাম) দেখাও"),
      L("Show the names of students who got <b>less than 70</b>", "যারা <b>৭০-এর কম</b> পেয়েছে তাদের নাম দেখাও"),
      L("Find the <b>highest</b> mark: keep the biggest <code>$3</code> in a variable and print it in <code>END</code>", "<b>সর্বোচ্চ</b> নম্বর বের করো: সবচেয়ে বড় <code>$3</code> একটা ভেরিয়েবলে রেখে <code>END</code> এ দেখাও"),
      L("From <code>people.csv</code>, print just the cities, without the header", "<code>people.csv</code> থেকে হেডার বাদ দিয়ে শুধু শহরগুলো দেখাও"),
    ],
    quiz: [
      { q: L("In the line “Sadia Math 91”, what is $2?", "“Sadia Math 91” লাইনে $2 কী?"), options: ["Sadia", "Math", "91"], answer: 1,
        why: L("$1 is Sadia, $2 is Math, $3 is 91.", "$1 হলো Sadia, $2 হলো Math, $3 হলো 91।") },
      { q: L("When does the END block run?", "END ব্লক কখন চলে?"),
        options: [L("Before the first line", "প্রথম লাইনের আগে"), L("On every line", "প্রতিটি লাইনে"), L("Once, after the last line", "একবার, শেষ লাইনের পরে")], answer: 2,
        why: L("BEGIN runs before, the main block on every line, END once at the very end.", "BEGIN চলে আগে, মূল ব্লক প্রতিটি লাইনে, আর END একবার একদম শেষে।") },
      { q: L("Your file uses commas: Rahim,Dhaka. How do you print the city?", "ফাইলে কমা আছে: Rahim,Dhaka। শহরটা কীভাবে দেখাবে?"),
        options: ["awk '{print $2}' f", "awk -F, '{print $2}' f", "awk -F, '{print $1}' f"], answer: 1,
        why: L("-F, makes the comma the separator, so the city is field 2.", "-F, কমাকে সেপারেটর বানায়, তাই শহর হলো ২ নম্বর ফিল্ড।") },
    ],
  },
];
