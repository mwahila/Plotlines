"use strict";

// Workspace schema, status options, and character name pools.
const key = "plotlines.workspace.v1";
const fresh = () => ({version:1,project:{title:"Untitled Story",premise:"",setting:"",genres:[]},characters:[],relationships:[],chapters:[],scenes:[],ideas:""});
const tabs = ["Overview","Characters","Connections","Concepts","Storyboard","Writing","Reading"];
const stages = ["Concept","In Progress","Drafted","Finished"];
function currentStage(stage) {
  return stage==="Idea"?"Concept":stage==="Outlined"?"In Progress":stage;
}
const genres = [
  "Adult","Adventure","Children's","Comedy","Coming-of-Age",
  "Contemporary Fiction","Crime","Dystopian","Erotic","Fan Fiction",
  "Fantasy","Historical Fiction","Horror","LGBTQ+","Literary Fiction",
  "Lovecraftian","Magical Realism","Monster","Mystery","Noir",
  "Parody","Post-Apocalypse","Psychological","Romance","Satire",
  "Science Fiction","Speculative Fiction","Spy","Superhero","Thriller",
  "Utopian","Vampire","Western","Young Adult","Zombie"
];
const genders = [["male","Male"],["neutral","Neutral"],["female","Female"]];
const namePools = {
  male: [
    "Aaron", "Adam", "Adrian", "Alan", "Albert", "Alexander", "Amir",
    "Andrew", "Anthony", "Anton", "Arjun", "Arthur", "Austin", "Ben",
    "Benjamin", "Bennett", "Billy", "Bradley", "Brandon", "Brian", "Bruce",
    "Bryan", "Caleb", "Cameron", "Carl", "Charles", "Christian", "Christopher",
    "Ciril", "Daniel", "Dario", "David", "Declan", "Dennis", "Donald",
    "Douglas", "Dylan", "Edward", "Elias", "Elijah", "Emil", "Enzo",
    "Eric", "Ethan", "Felix", "Frank", "Gabriel", "Gary", "George",
    "Gerald", "Gregory", "Harold", "Henry", "Hugo", "Idris", "Isaac",
    "Jack", "Jacob", "James", "Jason", "Jasper", "Jeffrey", "Jeremy",
    "Jerry", "Jesse", "Joe", "John", "Jonah", "Jonathan", "Jordan",
    "Jose", "Joseph", "Joshua", "Juan", "Justin", "Kamil", "Keith",
    "Kenji", "Kenneth", "Kevin", "Kofi", "Kyle", "Larry", "Lawrence",
    "Leon", "Liam", "Logan", "Luca", "Lucas", "Luke", "Malcolm",
    "Marco", "Mark", "Mason", "Mateo", "Matthew", "Micah", "Michael",
    "Miles", "Nathan", "Nicholas", "Nico", "Noah", "Omar", "Patrick",
    "Paul", "Peter", "Rafael", "Randy", "Raymond", "Richard", "Robert",
    "Roger", "Roman", "Ronald", "Ryan", "Samir", "Samuel", "Scott",
    "Sean", "Soren", "Stephen", "Steven", "Tariq", "Terry", "Theo",
    "Thomas", "Timothy", "Tomas", "Tyler", "Victor", "Vincent", "Walter",
    "Wayne", "William", "Willie", "Wyatt", "Zachary", "Zane"
  ],
  neutral: [
    "Ace", "Addie", "Addison", "Adi", "Adrean", "Adrian", "Aiden",
    "Ainsleigh", "Ainsley", "Ainslie", "Alex", "Alexis", "Allie", "Ally",
    "Alta", "Amari", "Andee", "Andi", "Andie", "Andy", "Angel",
    "Arden", "Ari", "Ariel", "Armani", "Ash", "Ashe", "Ashley",
    "Ashton", "Aspen", "Aubrey", "Auburn", "Aude", "Audie", "Audy",
    "August", "Averi", "Avery", "Ayden", "Bailee", "Bailey", "Baylee",
    "Billie", "Billy", "Blair", "Bobbie", "Bobby", "Brayden", "Briggs",
    "Brook", "Brooklyn", "Brynn", "Cacey", "Caden", "Cadence", "Cady",
    "Caelin", "Caiden", "Cam", "Camden", "Camdyn", "Cameron", "Campbell",
    "Camron", "Camryn", "Carlen", "Carmen", "Carson", "Carter", "Casey",
    "Cassidy", "Cayden", "Caylin", "Cedar", "Charlie", "Chey", "Chris",
    "Christan", "Cobie", "Coby", "Codie", "Cody", "Coren", "Corey",
    "Corrie", "Cory", "Cyan", "Cyd", "Cypress", "Cyprus", "Dakota",
    "Dale", "Dallas", "Dana", "Dani", "Dannie", "Danny", "Darci",
    "Darcy", "Darrell", "Darryl", "Dayrl", "Delaney", "Demi", "Demy",
    "Devan", "Devin", "Devyn", "Diamond", "Dominique", "Dorian", "Drew",
    "Dusty", "Dylan", "Easton", "Eden", "Elisha", "Ellery", "Elliot",
    "Ellis", "Ellory", "Elly", "Ember", "Embry", "Embyr", "Emerson",
    "Emery", "Emory", "Eris", "Esme", "Esmé", "Fae", "Fen",
    "Fenn", "Fin", "Finley", "Finn", "Florence", "Forrest", "Fox",
    "Fran", "Frances", "Gabbi", "Gabby", "Genesis", "Gerrie", "Gerry",
    "Gris", "Griz", "Grizz", "Hailey", "Haley", "Halie", "Halley",
    "Harlen", "Harlow", "Harlyn", "Harper", "Hartley", "Hayden", "Haylee",
    "Hayley", "Hilary", "Hollis", "Hunter", "Idgie", "Iggie", "Iggy",
    "Indigo", "Ira", "Izzy", "Jackie", "Jade", "Jaidan", "Jaiden",
    "Jaidin", "Jaidyn", "Jaime", "Jaimie", "Jamie", "Jan", "Jay",
    "Jaydan", "Jayden", "Jaydin", "Jaydyn", "Jaylin", "Jayme", "Jean",
    "Jerrie", "Jerry", "Jess", "Jesse", "Jessie", "Jett", "Jo",
    "Jody", "Joe", "Joey", "Jonni", "Jonnie", "Jude", "Juniper",
    "Justice", "Kacey", "Kacie", "Kaden", "Kai", "Kaiden", "Kam",
    "Kameron", "Kamron", "Karter", "Kasey", "Kay", "Kayden", "Kaylin",
    "Kelly", "Kelsey", "Kelsie", "Kendall", "Kerri", "Kerry", "Kirby",
    "Kit", "Kodi", "Koree", "Koren", "Kory", "Kris", "Krishna",
    "Kristen", "Ky", "Kye", "Kyle", "Kyrie", "Lacy", "Lain",
    "Landry", "Lane", "Larkin", "Laurel", "Lauren", "Lauris", "Leaf",
    "Lee", "Leighton", "Lennon", "Lennox", "Lesley", "Leslie", "Lin",
    "Lindsay", "Linn", "Logan", "London", "Londyn", "Lonnie", "Loren",
    "Lorin", "Lou", "Lowe", "Luan", "Luca", "Lyn", "Lynn",
    "Mackenzie", "Mackinley", "Madison", "Madox", "Mallory", "Marin", "Marion",
    "Marley", "Marlowe", "Mars", "Mason", "Mckinley", "Meadow", "Mel",
    "Meredith", "Merrill", "Micah", "Micki", "Mika", "Mischa", "Misha",
    "Morgan", "Neely", "Nicki", "Nico", "Nikko", "Niko", "Nova",
    "Paige", "Paisley", "Parker", "Pat", "Pax", "Payton", "Peyton",
    "Phoenix", "Piper", "Presley", "Quinn", "Rae", "Rain", "Raine",
    "Rainn", "Raven", "Ray", "Reagan", "Reese", "Reilly", "Remi",
    "Rémi", "Remington", "Remy", "Rémy", "Rey", "Riley", "River",
    "Robbie", "Robin", "Rogue", "Rori", "Rory", "Russi", "Ryan",
    "Rylan", "Rylee", "Ryley", "Sage", "Salix", "Sam", "Sammie",
    "Sammy", "Sandi", "Sandy", "Santana", "Sasha", "Sawyer", "Scout",
    "Seneca", "Shannon", "Shay", "Shea", "Shelley", "Siban", "Sibán",
    "Sky", "Skylar", "Skyler", "Slater", "Spencer", "Stacy", "Stevie",
    "Storm", "Syd", "Sydney", "Tash", "Tate", "Tatum", "Tay",
    "Tayler", "Taylor", "Teagen", "Teal", "Teegan", "Terra", "Terry",
    "Tobin", "Tommie", "Toni", "Tony", "Tori", "Torrey", "Tory",
    "Tracey", "Traci", "Tracy", "Tristen", "Tristyn", "Tyler", "Val",
    "Valentine", "Viv", "Vivian", "Whitney", "Willow", "Xan", "Xander",
    "Yael", "Zan", "Zane", "Zephyr", "Zoe", "Zoé", "Zoë",
    "Zoey"
  ],
  female: [
    "Abigail", "Aisha", "Alessia", "Alexis", "Alice", "Alma", "Amanda",
    "Amara", "Amber", "Amy", "Andrea", "Angela", "Anika", "Ann",
    "Anna", "Ashley", "Audrey", "Ava", "Ayla", "Barbara", "Betty",
    "Beverly", "Bianca", "Brenda", "Brittany", "Carol", "Carolyn", "Catherine",
    "Celeste", "Charlotte", "Cheryl", "Christina", "Christine", "Clara", "Cynthia",
    "Dahlia", "Danielle", "Deborah", "Debra", "Denise", "Diana", "Diane",
    "Donna", "Dorothy", "Elena", "Elizabeth", "Emily", "Emma", "Esme",
    "Evelyn", "Fiona", "Frances", "Freya", "Gloria", "Grace", "Hana",
    "Hannah", "Heather", "Helen", "Ines", "Iris", "Isabella", "Isla",
    "Jacqueline", "Janet", "Janice", "Jean", "Jennifer", "Jessa", "Jessica",
    "Joan", "Joyce", "Judith", "Judy", "Julia", "Julie", "Juniper",
    "Kamila", "Karen", "Katherine", "Kathleen", "Kathryn", "Kayla", "Kelly",
    "Kimberly", "Laura", "Lauren", "Leila", "Liana", "Linda", "Lisa",
    "Lori", "Lucia", "Madison", "Maeve", "Margaret", "Maria", "Marilyn",
    "Marisol", "Martha", "Mary", "Maya", "Megan", "Melissa", "Michelle",
    "Mina", "Nadia", "Nancy", "Naomi", "Natalie", "Nicole", "Noor",
    "Olivia", "Pamela", "Patricia", "Rachel", "Rebecca", "Renata", "Rhea",
    "Ruth", "Samantha", "Sandra", "Sara", "Sarah", "Selene", "Sharon",
    "Shirley", "Sofia", "Sophia", "Stephanie", "Susan", "Talia", "Teresa",
    "Theresa", "Tiffany", "Victoria", "Virginia", "Yuna", "Zara"
  ]
};
const surnames = [
  "Adams", "Adeyemi", "Aguilar", "Ahmed", "Alexander", "Allen", "Alvarez",
  "Anderson", "Andersson", "Bailey", "Baker", "Banerjee", "Barnes", "Bell",
  "Bennett", "Black", "Boyd", "Brooks", "Brown", "Bryant", "Burns",
  "Butler", "Byrne", "Cabral", "Campbell", "Campos", "Carter", "Castillo",
  "Castro", "Chavez", "Chen", "Choi", "Clark", "Clarke", "Cohen",
  "Cole", "Coleman", "Collins", "Cook", "Cooper", "Costa", "Cox",
  "Crawford", "Cruz", "Daniels", "Das", "Davis", "Diaz", "Dixon",
  "Dubois", "Dunn", "Edwards", "Ellis", "Evans", "Ferguson", "Fernandez",
  "Ferrer", "Fisher", "Flores", "Ford", "Foster", "Fox", "Freeman",
  "Gallagher", "Garcia", "Gardner", "Garza", "Gibson", "Gomez", "Gonzales",
  "Gonzalez", "Gordon", "Graham", "Grant", "Gray", "Green", "Griffin",
  "Gutierrez", "Guzman", "Haddad", "Hall", "Hamilton", "Harris", "Harrison",
  "Hart", "Hawkins", "Hayes", "Henderson", "Henry", "Hernandez", "Herrera",
  "Hicks", "Hill", "Holmes", "Howard", "Hughes", "Hunt", "Hunter",
  "Ibrahim", "Ito", "Jackson", "James", "Jansen", "Jenkins", "Jimenez",
  "Johnson", "Jones", "Jordan", "Keller", "Kelley", "Kelly", "Kennedy",
  "Kim", "King", "Kovács", "Laurent", "Lee", "Lewis", "Long",
  "Lopez", "Mahmoud", "Marlowe", "Marshall", "Martin", "Martinez", "Mason",
  "McDonald", "Medina", "Mendez", "Mendoza", "Meyer", "Miller", "Mills",
  "Mitchell", "Moore", "Morales", "Moreau", "Moreno", "Morgan", "Morris",
  "Munoz", "Murphy", "Murray", "Myers", "Navarro", "Nelson", "Nguyen",
  "Nichols", "Okafor", "Olson", "Ortiz", "Owens", "Palmer", "Park",
  "Parker", "Patel", "Patterson", "Payne", "Pereira", "Perez", "Perry",
  "Peterson", "Phillips", "Porter", "Powell", "Price", "Quinn", "Rahman",
  "Ramirez", "Ramos", "Reed", "Reyes", "Reynolds", "Rice", "Richardson",
  "Rivera", "Roberts", "Robertson", "Robinson", "Rodriguez", "Rogers", "Romero",
  "Rose", "Ross", "Rossi", "Ruiz", "Russell", "Ryan", "Salazar",
  "Sanchez", "Sanders", "Santos", "Sato", "Schmidt", "Scott", "Shah",
  "Shaw", "Silva", "Simmons", "Simpson", "Singh", "Smith", "Snyder",
  "Soto", "Spencer", "Stephens", "Stevens", "Stewart", "Stone", "Sullivan",
  "Tanaka", "Taylor", "Thomas", "Thompson", "Torres", "Tran", "Tucker",
  "Turner", "Vargas", "Vasquez", "Wagner", "Wahila", "Walker", "Wallace",
  "Ward", "Warren", "Washington", "Watson", "Weaver", "Webb", "Wells",
  "West", "White", "Williams", "Wilson", "Wood", "Woods", "Wright",
  "Wu", "Yılmaz", "Young", "Zhang", "Zulu"
];
const types = {character:"characters",connection:"relationships",chapter:"chapters",scene:"scenes"};
const $ = (selector) => document.querySelector(selector);
const sidebarToggle = $("#sidebar-toggle");
const sidebarContent = $("#sidebar-content");
sidebarToggle.addEventListener("click",()=>{
  const expanded = sidebarContent.inert;
  sidebarContent.inert = !expanded;
  sidebarToggle.setAttribute("aria-expanded",String(expanded));
  const label = expanded?"Collapse sidebar":"Expand sidebar";
  sidebarToggle.setAttribute("aria-label",label);
  sidebarToggle.title = label;
});

// Appearance and sidebar controls.
const themeKey = "plotlines.theme";
const darkMode = $("#dark-mode");
function setDarkMode(enabled) {
  document.documentElement.dataset.theme = enabled?"dark":"light";
  darkMode.querySelector("span").textContent = enabled?"Light Mode":"Dark Mode";
}
try {
  setDarkMode(localStorage.getItem(themeKey)==="dark");
} catch {
  setDarkMode(false);
}
darkMode.addEventListener("click",()=>{
  const switchTheme = ()=>{
    const enabled = document.documentElement.dataset.theme!=="dark";
    setDarkMode(enabled);
    try { localStorage.setItem(themeKey,enabled?"dark":"light"); }
    catch { /* The theme still applies for this session. */ }
  };
  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(switchTheme);
  } else {
    switchTheme();
  }
});
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let state = fresh(), tab = "Overview", editing, mapFocus = "";
let writingChapter, writingScene;
function status(message) {
  $("#status").textContent = message;
  $("#status").hidden = !message;
}
function validPortrait(value) {
  return typeof value==="string" && value.length<=250000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(value);
}
const ideaSizes = ["12pt","16pt","20pt","24pt"];
const savedIdeaSizes = new Set([...ideaSizes,"8pt","10pt","14pt","18pt","22pt"]);
const ideaColors = {
  Black:"#202020", Red:"#d3152b", Orange:"#bf4900", Yellow:"#946b00",
  Green:"#00813d", Blue:"#1558ed", Purple:"#8324d6"
};
const previousIdeaColors = new Map([
  ["#a52832",ideaColors.Red], ["#a64a14",ideaColors.Orange], ["#806100",ideaColors.Yellow],
  ["#22663d",ideaColors.Green], ["#225dab",ideaColors.Blue], ["#70449b",ideaColors.Purple]
]);

// Validate imported and locally stored stories, including older backups.
function validate(data) {
  const strings = (item, keys) => item && keys.every(k => typeof item[k] === "string");
  const rows = (list, keys) => Array.isArray(list) && list.every(item => strings(item, ["id",...keys]) && item.id) && new Set(list.map(item => item.id)).size === list.length;
  if (!data || data.version !== 1 || !strings(data.project, ["title","premise"]) || !data.project.title.trim() ||
      (data.project.setting!==undefined && typeof data.project.setting!=="string") ||
      (data.project.genres!==undefined && (!Array.isArray(data.project.genres) ||
        data.project.genres.some(genre=>!genres.includes(genre)))) ||
      (data.ideas!==undefined && typeof data.ideas!=="string") ||
      (data.ideasHtml!==undefined && typeof data.ideasHtml!=="string") ||
      !rows(data.characters, ["name","role","traits","notes"]) ||
      data.characters.some(c=>c.gender!==undefined && !genders.some(([id])=>id===c.gender)) ||
      data.characters.some(c=>c.portrait!==undefined && c.portrait!=="" && !validPortrait(c.portrait)) ||
      !rows(data.relationships, ["from","to","label","notes"]) ||
      !rows(data.chapters, ["title","summary"]) ||
      data.chapters.some(c => c.stage !== undefined && !stages.includes(currentStage(c.stage))) ||
      !rows(data.scenes, ["title","chapter","stage","summary"]) ||
      data.scenes.some(scene=>(scene.draftHtml!==undefined && typeof scene.draftHtml!=="string") ||
        (scene.highlights!==undefined && (!Array.isArray(scene.highlights) || !scene.highlights.every(pair=>
          Array.isArray(pair) && pair.length===2 && pair.every(Number.isSafeInteger) && pair[0]>=0 && pair[0]<pair[1]))))) throw Error("Choose a valid Plotlines backup.");
  const has = (list,id) => list.some(item => item.id === id);
  if (data.relationships.some(r => r.from === r.to || !has(data.characters,r.from) || !has(data.characters,r.to)) ||
      data.scenes.some(s => !stages.includes(currentStage(s.stage)) || (s.chapter && !has(data.chapters,s.chapter)) ||
        !Array.isArray(s.cast) || s.cast.some(id => !has(data.characters,id)))) throw Error("The backup contains invalid links or scene statuses.");
  for (const item of [...data.chapters,...data.scenes]) {
    if (item.stage!==undefined) item.stage=currentStage(item.stage);
  }
  if (data.ideasHtml!==undefined) data.ideasHtml = cleanIdeasHtml(data.ideasHtml);
  for (const scene of data.scenes) {
    if (scene.draftHtml!==undefined) scene.draftHtml = cleanIdeasHtml(scene.draftHtml);
  }
  return data;
}
try {
  const saved = localStorage.getItem(key);
  if (saved) state = validate(JSON.parse(saved));
} catch {
  status("Could not load saved data. You can restore a backup using Import.");
}
function commit(next,{refresh=true}={}) {
  try { localStorage.setItem(key, JSON.stringify(next)); }
  catch { status("Could not save changes. Check whether browser storage is available."); return false; }
  state = next;
  status("");
  if (refresh) render();
  return true;
}
const button = (action,label,id="",className="") => '<button type="button" class="'+className+'" data-action="'+action+'" data-id="'+esc(id)+'">'+esc(label)+'</button>';
const empty = (message) => '<p class="empty">'+esc(message)+'</p>';
const heading = (title,actions="") => '<div class="section-head"><h2>'+esc(title)+'</h2><div>'+actions+'</div></div>';
const find = (list,id) => state[list].find(item => item.id === id);

// Remember expanded and collapsed panels independently of story data.
const closedBoxesKey = "plotlines.closedBoxes";
const closedBoxes = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(closedBoxesKey)??"[]");
  if (Array.isArray(saved)) saved.filter(key=>typeof key==="string").forEach(key=>closedBoxes.add(key));
} catch { /* Start with open boxes when preferences are unavailable. */ }
function boxAttributes(group,id) {
  const key = group+":"+id;
  return ' data-collapse-key="'+esc(key)+'"'+(closedBoxes.has(key)?'':' open');
}
const boxAnimations = new WeakMap();
function rememberBoxes(boxes) {
  let changed = false;
  for (const box of boxes) {
    const key = box.dataset.collapseKey;
    const open = boxAnimations.get(box)?.open??box.open;
    if (open === !closedBoxes.has(key)) continue;
    if (open) closedBoxes.delete(key);
    else closedBoxes.add(key);
    changed = true;
  }
  if (changed) saveClosedBoxes();
}
function saveClosedBoxes() {
  try { localStorage.setItem(closedBoxesKey,JSON.stringify([...closedBoxes])); }
  catch { /* The current session still remembers the boxes. */ }
}

// Render the active view and restore its editor or reading annotations.
function render() {
  rememberBoxes($("#content").querySelectorAll("details[data-collapse-key]"));
  $("#delete-story").hidden = tab!=="Overview";
  if (tab==="Overview") $("#title").innerHTML=button("project",state.project.title,"","item-title");
  else $("#title").textContent=state.project.title;
  $("nav").innerHTML = tabs.map(name => (["Characters","Storyboard"].includes(name)?'<hr class="nav-divider" aria-hidden="true">':"")+'<button data-action="tab" data-id="'+name+'"'+(tab===name?' aria-current="page"':'')+'>'+name+'</button>').join("");
  $("#content").innerHTML = ({Overview:overview,Characters:characters,Connections:connections,Storyboard:chapters,Concepts:concepts,Writing:writing,Reading:reading})[tab]();
  readingTools.hidden = tab!=="Reading";
  if (tab!=="Reading") setReadingTool("");
  refreshReadingHighlights();
  if (tab==="Reading") refreshReadingBookmarks();
  const notes = $("#rich-text-document");
  if (notes) {
    ideasRange = undefined;
    pendingIdeasSize = undefined;
    ideasSizeCaret = undefined;
    if (tab==="Writing") notes.innerHTML = find("scenes",writingScene).draftHtml??"";
    else if (state.ideasHtml===undefined) notes.textContent=state.ideas??"";
    else notes.innerHTML=state.ideasHtml;
  }
}
function ideasIcon(path) {
  return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
}
function concepts() {
  return heading("Concepts")+richTextEditor("Concept notes");
}
function draftsEmpty(activity) {
  return '<div class="drafts-empty">'+empty("Add a chapter or scene in Storyboard to start "+activity+".")+'</div>';
}
function writing() {
  const chapters = state.chapters.map(({id,title},index)=>[id,(index+1)+". "+title]);
  if (state.scenes.some(scene=>!scene.chapter)) chapters.push(["","Unassigned Scenes"]);
  if (!chapters.length) return draftsEmpty("writing");
  if (!chapters.some(([id])=>id===writingChapter)) writingChapter = chapters[0][0];
  const chapterNumber = writingChapter?chapters.findIndex(([id])=>id===writingChapter)+1:undefined;
  const scenes = state.scenes.filter(scene=>scene.chapter===writingChapter);
  if (!scenes.some(scene=>scene.id===writingScene)) writingScene = scenes[0]?.id;
  const options = (items,selected) => items.map(([id,title])=>
    '<option value="'+esc(id)+'"'+(id===selected?' selected':'')+'>'+esc(title)+'</option>').join("");
  return '<div class="writing-selectors">'+
    '<label><strong>Chapter</strong><select id="writing-chapter">'+options(chapters,writingChapter)+'</select></label>'+
    '<label><strong>Scene</strong><select id="writing-scene"'+(scenes.length?'':' disabled')+'>'+
    (scenes.length?options(scenes.map(({id,title},index)=>[id,sceneNumber(index,chapterNumber)+" "+title]),writingScene):'<option>No scenes</option>')+
    '</select></label></div>'+
    (writingScene?writingDetails(find("scenes",writingScene))+richTextEditor("Scene draft"):
      empty("Add a scene to this chapter in Storyboard to start writing."));
}
function writingDetails(scene) {
  return '<details class="card writing-details"'+boxAttributes("writing-scene",scene.id)+'><summary>Scene Details <span id="writing-scene-status">'+statusBadge("scene",scene)+'</span></summary>'+
    '<form id="writing-details-form">'+field("title","Scene Title",scene.title,"required")+
    field("summary","Scene Beats",scene.summary,"textarea")+
    sceneCastChecklist(scene.cast)+
    '</form></details>';
}
function sceneNumber(index,chapterNumber) {
  return (chapterNumber===undefined?"":chapterNumber+".")+(index+1)+".";
}

// Share chapter and scene ordering between Reading and manuscript export.
function manuscriptChapters() {
  const groups = new Map(state.chapters.map(({id})=>[id,[]]));
  groups.set("",[]);
  for (const scene of state.scenes) groups.get(scene.chapter).push(scene);
  const chapters = state.chapters.map(({id,title},index)=>({
    id,title:(index+1)+". "+title,scenes:groups.get(id),number:index+1,
  }));
  if (groups.get("").length) chapters.push({id:"",title:"Unassigned Scenes",scenes:groups.get("")});
  return chapters;
}
function reading() {
  const readingChapter = (id,title,scenes,chapterNumber) => '<div class="reading-chapter-layer"><details class="card reading-chapter"'+boxAttributes("reading-chapter",id)+'>'+
    '<summary>'+esc(title)+'</summary><div class="stack">'+
    (scenes.length ? scenes.map((scene,index)=>'<details class="reading-scene"'+boxAttributes("reading-scene",scene.id)+'>'+
      '<summary>'+sceneNumber(index,chapterNumber)+' '+esc(scene.title)+'</summary>'+
      (scene.draftHtml?'<div class="reading-draft" data-reading-scene="'+esc(scene.id)+'">'+scene.draftHtml+'</div>':'<p class="hint">No draft yet.</p>')+
      '</details>').join("") : '<p class="hint">No scenes in this chapter.</p>')+
    '</div></details></div>';

  const chapters = manuscriptChapters();
  return chapters.length?'<div class="stack reading-chapters">'+
    chapters.map(({id,title,scenes,number})=>readingChapter(id,title,scenes,number)).join("")+'</div>':draftsEmpty("reading");
}
function richTextEditor(label) {
  return '<div class="ideas-editor"><div class="ideas-toolbar" role="group" aria-label="Text formatting">'+
    '<details class="ideas-size" id="ideas-font-size"><summary aria-label="Font size: 12 pt"><span>12 pt</span></summary>'+
      '<div class="ideas-size-menu">'+ideaSizes.map(size=>'<button type="button" data-idea-size="'+size+
        '" style="font-size:'+size+'" aria-current="'+(size==="12pt")+'">'+size.replace("pt"," pt")+'</button>').join("")+'</div></details>'+
    '<div class="ideas-palette" role="group" aria-label="Text color">'+
      Object.entries(ideaColors).map(([label,color])=>'<button type="button" class="color-swatch" data-color="'+color+
        '" style="--swatch:'+color+'" aria-label="'+label+'" title="'+label+'" aria-pressed="'+(label==="Black")+'"></button>').join("")+
    '</div>'+
    '<button type="button" data-format="bold" aria-label="Bold" title="Bold" aria-pressed="false"><b>B</b></button>'+
    '<button type="button" data-format="italic" aria-label="Italic" title="Italic" aria-pressed="false"><i class="italic-glyph">I</i></button>'+
    '<button type="button" data-format="underline" aria-label="Underline" title="Underline" aria-pressed="false"><u>U</u></button>'+
    '<button type="button" data-format="strikeThrough" aria-label="Strikethrough" title="Strikethrough" aria-pressed="false"><s>ab</s></button>'+
    '<button type="button" data-format="subscript" aria-label="Subscript" title="Subscript" aria-pressed="false">x₂</button>'+
    '<button type="button" data-format="superscript" aria-label="Superscript" title="Superscript" aria-pressed="false">x²</button>'+
    '<button type="button" data-format="removeFormat" aria-label="Clear Formatting" title="Clear Formatting">'+
      ideasIcon("M3 5h2 M8 5h9 M10 5v3 M10 13v4 M3 2l14 16")+'</button>'+
    '<div class="ideas-list-tools">'+
    '<button type="button" data-format="insertUnorderedList" aria-label="Bullets" title="Bullets" aria-pressed="false">'+
      '<svg viewBox="0 0 20 20" aria-hidden="true"><g fill="currentColor"><circle cx="3.5" cy="4" r="1.65"/><circle cx="3.5" cy="10" r="1.65"/><circle cx="3.5" cy="16" r="1.65"/></g><path d="M8 4h9 M8 10h9 M8 16h9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'+'</button>'+
    '<button type="button" data-format="indent" aria-label="Indent" title="Indent">'+
      ideasIcon("M3 4h14 M9 8h8 M9 12h8 M3 16h14 M3 8l2 2-2 2")+'</button>'+
    '<button type="button" data-format="outdent" aria-label="Outdent" title="Outdent">'+
      ideasIcon("M3 4h14 M9 8h8 M9 12h8 M3 16h14 M5 8l-2 2 2 2")+'</button>'+
    '</div><div class="ideas-character-tools">'+
    '<button type="button" id="special-characters" aria-label="Special Characters" title="Special Characters" aria-haspopup="dialog" aria-controls="character-map-dialog">Ω</button>'+
    '</div></div>'+
    '<div id="rich-text-document" class="ideas-document" contenteditable="true" role="textbox" aria-label="'+esc(label)+'" aria-multiline="true"></div></div>';
}
function paletteColor(value) {
  const raw = value?.toLowerCase();
  const rgb = raw?.match(/^rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)$/);
  const hex = rgb?"#"+rgb.slice(1).map(part=>Number(part).toString(16).padStart(2,"0")).join(""):raw;
  return Object.values(ideaColors).includes(hex)?hex:previousIdeaColors.get(hex)??null;
}

// Keep only the markup and styles supported by the rich-text editors.
function cleanIdeasHtml(html) {
  const template = document.createElement("template");
  template.innerHTML=html;
  const allowed = new Set(["B","STRONG","I","EM","U","S","STRIKE","SUB","SUP","P","DIV","BR","UL","OL","LI","BLOCKQUOTE"]);
  for (const element of template.content.querySelectorAll("*")) {
    if (element.namespaceURI!=="http://www.w3.org/1999/xhtml" || ["SCRIPT","STYLE","IFRAME","OBJECT","TEMPLATE"].includes(element.tagName)) {
      element.remove();
    } else {
      const inline = ["SPAN","FONT"].includes(element.tagName);
      const color = inline?paletteColor(element.tagName==="FONT"?element.getAttribute("color")||element.style.color:element.style.color):null;
      const size = inline && savedIdeaSizes.has(element.style.fontSize)?element.style.fontSize:null;
      const strike = inline && element.style.textDecorationLine.split(" ").includes("line-through");
      if (!allowed.has(element.tagName) && !color && !size && !strike) {
        element.replaceWith(...element.childNodes);
        continue;
      }
      for (const attr of element.getAttributeNames()) element.removeAttribute(attr);
      if (size) element.style.fontSize=size;
      if (strike) element.style.textDecorationLine="line-through";
      if (color) {
        if (element.tagName==="FONT") element.setAttribute("color",color);
        else element.style.color=color;
      }
    }
  }
  return template.innerHTML;
}

// Overview, character cards, and the connections map.
function overview() {
  const sections = [["Characters",state.characters.length,"Track character traits, roles, and motivations."],["Connections",state.relationships.length,"Map and edit connections between characters."],["Storyboard",state.chapters.length,"Arrange chapters and outline what happens.","Chapters"],["Writing",state.scenes.length,"Write scenes and track their progress.","Scenes"]];
  const details = [["Premise",state.project.premise],["Setting",state.project.setting]].map(([label,value])=>{
    const name = label.toLowerCase();
    const hasValue = Boolean(value?.trim());
    return '<button type="button" class="hero story-detail" data-action="project" data-focus="'+name+
      '" aria-label="'+(hasValue?"Edit ":"Add ")+name+'"><span class="eyebrow">'+label+'</span>'+
      (hasValue?'<span class="story-detail-copy">'+esc(value)+'</span>':
        '<span class="meta">Click to add a '+name+'.</span>')+'</button>';
  }).join("");
  const selectedGenres = state.project.genres??[];
  const genreBox = '<button type="button" class="hero story-detail" data-action="project" data-focus="genres" aria-label="'+
    (selectedGenres.length?"Edit genres":"Add a genre")+'"><span class="eyebrow">Genre</span>'+
    (selectedGenres.length?selectedGenres.map(genre=>'<span class="pill">'+esc(genre)+'</span>').join(""):
      '<span class="meta">Click to add a genre.</span>')+'</button>';
  return '<div class="overview-layout"><div class="stack">'+details+genreBox+'</div><div class="stack">'+sections.map(([name,count,description,label=name]) =>
    '<button type="button" class="card interactive-card page-link" data-action="tab" data-id="'+name+'">'+
    '<span class="stat">'+count+'</span><span class="page-link-copy"><span class="eyebrow">'+label+'</span>'+
    '<span class="meta">'+description+'</span></span></button>').join("")+'</div></div>';
}
function addCard(action,label) {
  return '<button type="button" class="card add-card" data-action="'+action+'"><span aria-hidden="true">+</span>'+label+'</button>';
}
function portraitImage(portrait) {
  return portrait?'<img class="character-portrait" src="'+esc(portrait)+'" alt="" width="64" height="64">':"";
}
const silhouettePaths = {
  neutral: "M11 64v-5c1-6 6-9 12-11l4-3v-5c-4-2-7-8-7-14 0-9 5-15 13-15 9 0 14 6 14 15 0 6-4 12-8 15v4l4 3c6 2 11 5 12 11v5z",
  male: "M8 64v-6c1-6 7-9 14-11l5-3v-6c-3-2-5-6-5-9-3 0-4-3-3-6 0-2 1-2 2-2-1-6 2-11 6-13 6-4 15-2 19 2l-2 3c3 3 3 7 2 11l3 5-4 2-1 5c-1 3-3 4-5 4v4l5 3c7 2 12 5 13 11v6z",
  female: "M11 64v-5c1-5 5-9 12-11l4-3v-4c-4 3-10 4-15 2 4-5 3-10 3-17 0-11 7-18 17-18 9 0 15 6 16 14l-2 4 3 5-4 2c0 5-3 8-7 8v4l5 3c6 2 11 6 12 11v5z"
};
const portraitSymbols = {
  male: '<circle cx="5" cy="11" r="3.5"/><path d="M8 8l6-6M9 2h5v5"/>',
  female: '<circle cx="8" cy="5" r="3.5"/><path d="M8 8.5V15m-3-2.5h6"/>'
};
function characterPortrait(character) {
  if (character.portrait) return portraitImage(character.portrait);
  const gender=character.gender??"neutral";
  const symbol=portraitSymbols[gender];
  return '<span class="character-portrait portrait-silhouette" data-gender="'+esc(gender)+'" aria-hidden="true">'+
    '<svg viewBox="0 0 64 64"><path fill="currentColor" d="'+silhouettePaths[gender]+'"/></svg>'+
    (symbol?'<span class="portrait-symbol"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+symbol+'</svg></span>':"")+'</span>';
}
function portraitFields(portrait) {
  return '<label>Portrait<input id="portrait-file" type="file" accept="image/*"></label>'+
    (portrait?'<div class="portrait-preview">'+portraitImage(portrait)+
      '<label class="portrait-remove"><input id="portrait-remove" type="checkbox">Remove current portrait</label></div>':"");
}
async function resizePortrait(file) {
  const bitmap=await createImageBitmap(file);
  try {
    const scale=Math.min(1,384/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));
    canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    const context=canvas.getContext("2d");
    context.fillStyle="#f7f7ef";
    context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(bitmap,0,0,canvas.width,canvas.height);
    const portrait=canvas.toDataURL("image/jpeg",.82);
    if (!validPortrait(portrait)) throw Error("Unable to encode portrait.");
    return portrait;
  } finally {
    bitmap.close();
  }
}
function characters() {
  const cards = state.characters.map(c =>
    '<button type="button" class="card interactive-card" data-action="character" data-id="'+esc(c.id)+
    '" aria-label="Edit '+esc(c.name)+'"><span class="character-heading">'+characterPortrait(c)+
    '<span class="card-title">'+esc(c.name)+'</span></span>'+
    (c.role?'<span class="meta">'+esc(c.role)+'</span>':"")+
    (c.traits.trim()?'<span>'+c.traits.split(",").filter(t=>t.trim()).map(t=>'<span class="pill">'+esc(t.trim())+'</span>').join("")+'</span>':"")+
    (c.notes?'<span class="character-notes">'+esc(c.notes)+'</span>':"")+'</button>');
  return heading("Characters")+'<div class="grid character-grid">'+cards.join("")+addCard("character","Add Character")+'</div>';
}
function connections() {
  const byName = new Intl.Collator(undefined,{sensitivity:"base"});
  const links = state.relationships.map(connection=>({
    connection,
    first:find("characters",connection.from).name,
    second:find("characters",connection.to).name,
  })).sort((a,b)=>byName.compare(a.first,b.first)||byName.compare(a.second,b.second))
    .map(({connection,first,second})=>'<button type="button" class="card connection-card" data-action="connection" data-id="'+esc(connection.id)+'">'+
      '<strong>'+esc(first)+'<br>'+esc(second)+'</strong><span>'+esc(connection.label)+'</span>'+
      (connection.notes?'<span class="meta">'+esc(connection.notes)+'</span>':"")+'</button>');
  return connectionMap()+heading("Connections")+
    (state.characters.length>1?'<div class="grid connection-grid">'+addCard("connection","Add Connection")+links.join("")+'</div>':
      empty("Add two characters to start linking them."));
}
function connectionMap() {
  if (!state.characters.length) return heading("Connection Map")+empty("Add characters to see them on the map.");
  if (mapFocus && !find("characters",mapFocus)) mapFocus = "";
  const connected = state.relationships.filter(r => !mapFocus || r.from === mapFocus || r.to === mapFocus);
  const related = new Set(connected.flatMap(r => [r.from,r.to]));
  const cast = state.characters.filter(c => !mapFocus || c.id === mapFocus || related.has(c.id));
  const orbit = cast.filter(c => c.id !== mapFocus);
  const scale = Math.max(1,orbit.length / 5);
  const size = Math.ceil(400 * scale);
  const positions = new Map();
  if (mapFocus) positions.set(mapFocus,[size/2,size/2]);
  orbit.forEach((c,i) => {
    const angle = 2 * Math.PI * i / orbit.length - Math.PI / 2;
    const x = orbit.length === 1 ? size/2 : size/2 + (size/2-76)*Math.cos(angle);
    const y = orbit.length === 1 && !mapFocus ? size/2 : size/2 + (size/2-86)*Math.sin(angle);
    positions.set(c.id,[x,y]);
  });
  const paths = connected.map(r => {
    const [x1,y1] = positions.get(r.from), [x2,y2] = positions.get(r.to);
    return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'"><title>'+esc(r.label)+'</title></path>';
  }).join("");
  const nodes = cast.map(c => {
    const [x,y] = positions.get(c.id);
    return '<button class="map-node" type="button" data-action="map-focus" data-id="'+esc(c.id)+'" aria-pressed="'+(mapFocus===c.id)+'" style="left:'+(100*x/size)+'%;top:'+(100*y/size)+'%" title="'+esc(c.name)+'">'+characterPortrait(c)+'<span class="map-node-name">'+esc(c.name)+'</span></button>';
  }).join("");
  const options = state.characters.map(c => '<option value="'+esc(c.id)+'"'+(mapFocus===c.id?' selected':'')+'>'+esc(c.name)+'</option>').join("");
  const list = connected.length ? '<ul class="map-links">'+connected.map(r=>
    '<li>'+button("connection",find("characters",r.from).name+' · '+r.label+' · '+find("characters",r.to).name,r.id,"item-title")+'</li>').join("")+'</ul>' :
    '<p class="hint">No connections to show.</p>';
  const focusControl = '<label class="map-focus-label"><strong>Focus On A Character</strong><select id="map-focus"><option value="">Entire Cast</option>'+options+'</select></label>';
  return heading("Connection Map")+
    '<div class="connection-map"><div class="connection-map-layout">'+
    '<div class="map-frame" tabindex="0" role="region" aria-label="Connection graph">'+
    '<div class="map-plot" style="--plot-size:'+size+'">'+
    '<svg viewBox="0 0 '+size+' '+size+'" preserveAspectRatio="none" aria-hidden="true">'+paths+'</svg>'+nodes+'</div></div>'+
    '<div class="connection-map-details">'+focusControl+list+'</div></div></div>';
}

// Storyboard rows and scene status controls.
function reorderGrip(title) {
  return '<button class="scene-grip" type="button" draggable="true" aria-pressed="false" aria-label="Reorder '+esc(title)+'" title="Drag to reorder, or select this handle and then another">⠿</button>';
}
function statusBadge(type,item) {
  const stage = item.stage??stages[0];
  const label = item.title+" status: "+stage+". Activate to change to "+nextStage(stage)+".";
  return '<button type="button" class="status-badge" data-action="cycle-status" data-type="'+type+
    '" data-id="'+esc(item.id)+'" data-stage="'+esc(stage)+'" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+esc(stage)+'</button>';
}
function nextStage(stage) {
  return stages[(stages.indexOf(stage)+1)%stages.length];
}
function chapters() {
  const assigned = (id) => state.scenes.filter(s=>s.chapter===id);
  const sceneList = (scenes,chapterNumber) => scenes.length?'<ol class="scene-list" role="list">'+scenes.map((s,index)=>
    '<li data-action="scene" data-id="'+esc(s.id)+'" data-scene="'+esc(s.id)+'"><div class="scene-heading">'+reorderGrip(s.title)+
    '<div>'+button("scene",sceneNumber(index,chapterNumber)+" "+s.title,s.id,"item-title")+' '+statusBadge("scene",s)+'</div></div></li>').join("")+'</ol>':
    '<p class="hint">No scenes assigned.</p>';
  const cards = state.chapters.map((c,i) =>
    '<details class="chapter" data-action="chapter" data-id="'+esc(c.id)+'" data-chapter="'+esc(c.id)+'"'+boxAttributes("storyboard-chapter",c.id)+'><summary>'+
    (state.chapters.length>1?reorderGrip(c.title):"")+' '+'<button type="button" class="item-title" data-action="chapter" data-id="'+esc(c.id)+'">'+
    (i+1)+'. '+esc(c.title)+'</button> '+statusBadge("chapter",c)+'</summary>'+
    '<div class="chapter-body"><div class="chapter-outline"><p>'+esc(c.summary)+'</p></div>'+
    '<div class="chapter-scenes">'+sceneList(assigned(c.id),i+1)+
    '<div class="actions"><button type="button" data-action="chapter-scene" data-id="'+esc(c.id)+
    '"><span aria-hidden="true">+</span> Add Scene</button></div></div></div></details>');
  return heading("Storyboard")+'<div class="stack">'+
    cards.join("")+addCard("chapter","Add Chapter")+'</div>'+
    (assigned("").length?heading("Unassigned Scenes")+sceneList(assigned("")):"");
}
function characterNameField(name) {
  return '<label for="character-name-input">Name</label><div class="character-name-field">'+
    '<input id="character-name-input" name="name" value="'+esc(name)+'" required>'+
    '<button type="button" class="name-randomizer" data-action="randomize-name" aria-label="Randomize character name" title="Randomize character name">'+
    '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="2.5" width="15" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>'+
    '<circle cx="6.5" cy="6.5" r="1" fill="currentColor"/><circle cx="10" cy="10" r="1" fill="currentColor"/>'+
    '<circle cx="13.5" cy="13.5" r="1" fill="currentColor"/></svg></button>'+
    '<span id="name-announcement" class="name-announcement" role="status"></span></div>';
}
function randomizeCharacterName() {
  const input = $("#character-name-input");
  if (!input) return;
  const gender = $('#editor input[name="gender"]:checked')?.value??"neutral";
  const givenNames = namePools[gender]??namePools.neutral;
  const givenIndex = Math.floor(Math.random()*givenNames.length);
  const surname = surnames[Math.floor(Math.random()*surnames.length)];
  const suggestion = givenNames[givenIndex]+" "+surname;
  input.value = suggestion===input.value ? givenNames[(givenIndex+1)%givenNames.length]+" "+surname : suggestion;
  $("#name-announcement").textContent=input.value;
}
function field(name,label,value="",kind="text",options=[]) {
  let control;
  if (kind==="textarea") control = '<textarea name="'+name+'">'+esc(value)+'</textarea>';
  else if (kind==="select") {
    control = '<select name="'+name+'"'+(name==="chapter"?"":" required")+'>'+
      options.map(([id,label])=>'<option value="'+esc(id)+'"'+(id===value?" selected":"")+'>'+esc(label)+'</option>').join("")+'</select>';
  } else control = '<input name="'+name+'" value="'+esc(value)+'"'+(kind==="required"?' required':'')+'>';
  return '<label>'+label+control+'</label>';
}
function sceneCastChecklist(selected) {
  const cast = state.characters.map(({id,name})=>[id,name]);
  return selectionChecklist("cast","Characters In This Scene",cast,selected,
    '<button type="button" class="checklist-option checklist-add-character" data-action="add-scene-character">'+
    '<span class="checklist-mark" aria-hidden="true"></span><span>Add Character</span></button>');
}
function selectionChecklist(name,label,options,selected,lastEntry="") {
  if (!options.length && !lastEntry) return "";
  return '<fieldset class="checklist"><legend>'+esc(label)+'</legend><div class="checklist-options">'+
    options.map(([id,text])=>'<label><input type="checkbox" name="'+esc(name)+'" value="'+esc(id)+'"'+
      (selected.includes(id)?" checked":"")+'><span class="checklist-option"><span class="checklist-mark" aria-hidden="true"></span>'+
      '<span>'+esc(text)+'</span></span></label>').join("")+lastEntry+'</div></fieldset>';
}
function editorToggle(name,label,options,current) {
  return '<fieldset class="stage-toggle"><legend>'+esc(label)+'</legend><div class="stage-options">'+
    options.map(([value,text])=>'<label><input type="radio" name="'+esc(name)+'" value="'+esc(value)+'"'+
      (value===current?' checked':'')+'><span>'+esc(text)+'</span></label>').join("")+
    '</div></fieldset>';
}

// Populate the shared popup for the selected item type.
function openEditor(type,id="",chapter="") {
  editing = {type,id};
  const item = type==="project"?state.project:find(types[type],id)||{};
  const cast = state.characters.map(c=>[c.id,c.name]);
  const fields = {
    project:()=>field("title","Story Title",item.title,"required")+field("premise","Premise",item.premise,"textarea")+field("setting","Setting",item.setting,"textarea")+
      selectionChecklist("genres","Genre",genres.map(genre=>[genre,genre]),item.genres??[]),
    character:()=>characterNameField(item.name)+field("role","Role in the story",item.role)+field("traits","Traits (comma-separated)",item.traits)+field("notes","Motivation, arc, and notes",item.notes,"textarea")+portraitFields(item.portrait),
    connection:()=>field("from","First character",item.from||cast[0]?.[0],"select",cast)+field("to","Second character",item.to||cast[1]?.[0],"select",cast)+field("label","Connection",item.label,"required")+field("notes","Connection notes",item.notes,"textarea"),
    chapter:()=>field("title","Chapter title",item.title,"required")+field("summary","Chapter outline",item.summary,"textarea"),
    scene:()=>field("title","Scene title",item.title,"required")+field("summary","Scene beats",item.summary,"textarea") +
      (id ? "" : field("chapter","Chapter",chapter,"select",[["","Unassigned"],...state.chapters.map((c,i)=>[c.id,(i+1)+". "+c.title])])) +sceneCastChecklist(item.cast??[])
  };
  $("#editor-title").textContent=type==="project"?"Edit Story Details":(id?"Edit ":"Add ")+type[0].toUpperCase()+type.slice(1);
  $("#form").dataset.type=type;
  $('#form button[type="submit"]').disabled=false;
  const toggles = {
    character:()=>editorToggle("gender","Gender",genders,item.gender??"neutral"),
    chapter:()=>editorToggle("stage","Status",stages.map(stage=>[stage,stage]),item.stage??stages[0])
  };
  toggles.scene=toggles.chapter;
  $("#editor-status").innerHTML=toggles[type]?.()??"";
  $("#fields").innerHTML=fields[type]();
  $("#remove").hidden=!id;
  $("#form-error").hidden=true;
  const dialog = $("#editor");
  if (dialog.open) {
    $("#character-name-input")?.focus();
    dialog.scrollTop = 0;
  } else {
    dialog.showModal();
  }
}
let suspendedSceneEditor;
function addCharacterFromScene() {
  const editor = $("#editor");
  if (editor.open && editing.type==="scene") {
    const formError = $("#form-error");
    suspendedSceneEditor = {
      editing,
      title:$("#editor-title").textContent,
      fields:[...$("#fields").childNodes],
      status:[...$("#editor-status").childNodes],
      error:{text:formError.textContent,hidden:formError.hidden},
      scrollTop:editor.scrollTop,
    };
  }
  openEditor("character");
}
function finishEditor(characterAdded=false) {
  const editor = $("#editor");
  if (!suspendedSceneEditor) {
    editor.close();
    if (characterAdded && tab==="Writing") $("#writing-details-form .checklist-add-character")?.focus();
    return;
  }
  const scene = suspendedSceneEditor;
  suspendedSceneEditor = undefined;
  editing = scene.editing;
  $("#form").dataset.type = "scene";
  $('#form button[type="submit"]').disabled = false;
  $("#editor-title").textContent = scene.title;
  $("#fields").replaceChildren(...scene.fields);
  $("#editor-status").replaceChildren(...scene.status);
  $("#form-error").textContent = scene.error.text;
  $("#form-error").hidden = scene.error.hidden;
  $("#remove").hidden = !editing.id;
  if (characterAdded) {
    const selected = new FormData($("#form")).getAll("cast");
    $("#fields .checklist").outerHTML = sceneCastChecklist(selected);
  }
  $("#fields .checklist-add-character").focus({preventScroll:true});
  editor.scrollTop = scene.scrollTop;
}
$("#editor").addEventListener("cancel",event=>{
  if (!suspendedSceneEditor) return;
  event.preventDefault();
  finishEditor();
});
function formError(message) {
  $("#form-error").textContent=message;
  $("#form-error").hidden=false;
}
$("#form").addEventListener("submit",async event=>{
  event.preventDefault();
  const request=editing, {type,id}=request, form=new FormData(event.currentTarget);
  const submit=$('#form button[type="submit"]');
  if (submit.disabled) return;
  const values=Object.fromEntries([...form].map(([name,value])=>[name,value.trim()]));
  if (!(values.title ?? values.name ?? values.label)) return formError("Enter a name, title, or connection.");
  if(type==="connection" && values.from===values.to) return formError("Choose two different characters.");
  if(type==="scene") values.cast=form.getAll("cast");
  if(type==="character"){
    const file=$("#portrait-file").files[0];
    if(file){
      submit.disabled=true;
      try {
        values.portrait=await resizePortrait(file);
      } catch {
        if(editing===request && $("#editor").open) formError("This image could not be opened. Try a JPEG, PNG, or WebP file.");
        return;
      } finally {
        if(editing===request) submit.disabled=false;
      }
      if(editing!==request || !$("#editor").open) return;
    } else if($("#portrait-remove")?.checked) {
      values.portrait="";
    }
  }
  const next=structuredClone(state);
  if(type==="project") {
    values.genres=form.getAll("genres");
    Object.assign(next.project,values);
  }
  else {
    const list=next[types[type]];
    if(id) Object.assign(list.find(item=>item.id===id),values);
    else list.push({...values,id:crypto.randomUUID()});
  }
  if(commit(next)) finishEditor(type==="character");
  else formError("Your browser could not save the change.");
});
$("#cancel").onclick=()=>finishEditor();
const deleteItemDialog = $("#delete-item-dialog");
$("#remove").onclick=()=>{
  const {type}=editing;
  const details={
    character:" Its connections and scene links will be removed.",
    chapter:" Its scenes will become unassigned.",
    scene:" Its draft will also be deleted.",
  };
  const label = "Delete "+type[0].toUpperCase()+type.slice(1);
  $("#delete-item-title").textContent=label;
  $("#confirm-delete-item span").textContent=label;
  $("#delete-item-description").textContent="This permanently deletes this "+type+"."+(details[type]??"");
  $("#delete-item-error").hidden=true;
  deleteItemDialog.showModal();
};
$("#delete-item-form").addEventListener("submit",event=>{
  if (event.submitter?.value!=="delete") return;
  event.preventDefault();
  const {type,id}=editing, next=structuredClone(state);
  next[types[type]]=next[types[type]].filter(item=>item.id!==id);
  if(type==="chapter") next.scenes.forEach(s=>{if(s.chapter===id)s.chapter="";});
  if(type==="character"){
    next.relationships=next.relationships.filter(r=>r.from!==id && r.to!==id);
    next.scenes.forEach(s=>{s.cast=s.cast.filter(c=>c!==id);});
  }
  if (commit(next)) {
    deleteItemDialog.close();
    $("#editor").close();
  } else {
    $("#delete-item-error").hidden=false;
  }
});
function sceneGroup(scene) {
  return scene.chapter;
}

// Place chapters and scenes by drag or keyboard while preserving their assignments.
function reorderItem(sourceRow,targetRow,after,restoreFocus=false) {
  const chapter = sourceRow.hasAttribute("data-chapter");
  const type = chapter ? "chapter" : "scene";
  const collection = chapter ? "chapters" : "scenes";
  const id = sourceRow.dataset[type], targetId = targetRow.dataset[type];
  const source = find(collection,id), target = find(collection,targetId);
  if (!source || !canReorder(sourceRow,targetRow)) return;
  const next = structuredClone(state);
  const destination = !chapter && tab==="Storyboard" ? targetRow.dataset.chapter ?? target?.chapter : undefined;
  const reassigned = destination !== undefined && destination !== source.chapter;
  if (reassigned) {
    const [scene] = next.scenes.splice(next.scenes.findIndex(item=>item.id===id),1);
    scene.chapter = destination;
    const anchor = target ? next.scenes.findIndex(item=>item.id===targetId)+Number(after) :
      next.scenes.findLastIndex(item=>item.chapter===destination)+1 || next.scenes.length;
    next.scenes.splice(anchor,0,scene);
  } else {

    const inGroup = item => chapter || sceneGroup(item)===sceneGroup(source);
    const ordered = next[collection].filter(inGroup);
    const [moved] = ordered.splice(ordered.findIndex(item=>item.id===id),1);
    const index = target ? ordered.findIndex(item=>item.id===targetId)+Number(after) : ordered.length;
    ordered.splice(index,0,moved);
    let slot = 0;
    next[collection] = next[collection].map(item => inGroup(item) ? ordered[slot++] : item);
  }
  const moved = next[collection].find(item=>item.id===id);
  const ordered = next[collection].filter(item=>chapter || sceneGroup(item)===sceneGroup(moved));

  if (!commit(next)) return;
  if (reassigned) {
    const chapterBox = Array.from(document.querySelectorAll("details[data-chapter]")).find(box=>box.dataset.chapter===destination);
    if (chapterBox) chapterBox.open = true;
  }
  if (restoreFocus) {
    const row = Array.from(document.querySelectorAll("[data-"+type+"]")).find(item=>item.dataset[type]===id);
    row?.querySelector(".scene-grip")?.focus();
  }
  const location = reassigned ? " in "+(find("chapters",destination)?.title || "Unassigned Scenes") : "";
  status("Moved “"+source.title+"” to position "+(ordered.indexOf(moved)+1)+" of "+ordered.length+location+".");
}
const sceneContent = $("#content");

// Reading tools: highlights are stored as text offsets in each scene.
const readingTools = $("#reading-tools");
const readingHighlightsSupported = Boolean(window.CSS?.highlights && typeof Highlight==="function");
readingTools.querySelector('[data-reading-mode="highlight"]').hidden = !readingHighlightsSupported;
function setReadingTool(mode) {
  if (mode) sceneContent.dataset.readingTool = mode;
  else delete sceneContent.dataset.readingTool;
  for (const button of readingTools.querySelectorAll("[data-reading-mode]")) {
    button.setAttribute("aria-pressed",String(button.dataset.readingMode===mode));
  }
  clearReadingPreview();
}
readingTools.addEventListener("click",event=>{
  const button = event.target.closest("[data-reading-mode]");
  if (!button) return;
  const mode = button.dataset.readingMode;
  setReadingTool(sceneContent.dataset.readingTool===mode?"":mode);
});
function readingHighlightRange(draft,start,end) {
  const walker = document.createTreeWalker(draft,NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let index = 0;
  let started = false;
  for (let node=walker.nextNode();node;node=walker.nextNode()) {
    const next = index+node.length;
    if (!started && start<next) {
      range.setStart(node,start-index);
      started = true;
    }
    if (started && end<=next) {
      range.setEnd(node,end-index);
      return range;
    }
    index = next;
  }
}
function refreshReadingHighlights() {
  if (!readingHighlightsSupported) return;
  const highlights = new Highlight();
  for (const draft of sceneContent.querySelectorAll("[data-reading-scene]")) {
    const scene = find("scenes",draft.dataset.readingScene);
    for (const [start,end] of scene.highlights??[]) {
      const range = readingHighlightRange(draft,start,end);
      if (range) highlights.add(range);
    }
  }
  CSS.highlights.set("plotlines-reading",highlights);
}
function eraseReadingHighlight(draft,x,y) {
  const scene = find("scenes",draft.dataset.readingScene);
  const index = (scene.highlights??[]).findIndex(([start,end])=>{
    const range = readingHighlightRange(draft,start,end);
    return range && Array.from(range.getClientRects()).some(rect=>x>=rect.left && x<=rect.right && y>=rect.top && y<=rect.bottom);
  });
  if (index<0) return false;
  const highlights = scene.highlights.filter((_,i)=>i!==index);
  const scenes = state.scenes.map(item=>item===scene?{...item,highlights}:item);
  if (commit({...state,scenes},{refresh:false})) {
    setReadingTool("");
    refreshReadingHighlights();
  }
  return true;
}
function saveReadingHighlight() {
  if (sceneContent.dataset.readingTool!=="highlight") return;
  const selection = window.getSelection();
  if (!selection?.rangeCount || selection.isCollapsed) return;
  const selected = selection.getRangeAt(0);
  const ancestor = selected.commonAncestorContainer;
  const element = ancestor.nodeType===Node.ELEMENT_NODE?ancestor:ancestor.parentElement;
  const draft = element?.closest("[data-reading-scene]");
  if (!draft || !sceneContent.contains(draft)) return;
  const scene = find("scenes",draft.dataset.readingScene);
  const prefix = document.createRange();
  prefix.selectNodeContents(draft);
  prefix.setEnd(selected.startContainer,selected.startOffset);
  const start = prefix.toString().length;
  const end = start+selected.toString().length;
  if (start===end) return;
  const highlights = [];
  for (const [from,to] of [...(scene.highlights??[]),[start,end]].sort((a,b)=>a[0]-b[0])) {
    const last = highlights.at(-1);
    if (last && from<=last[1]) last[1] = Math.max(last[1],to);
    else highlights.push([from,to]);
  }
  const scenes = state.scenes.map(item=>item===scene?{...item,highlights}:item);
  if (commit({...state,scenes},{refresh:false})) {
    selection.removeAllRanges();
    setReadingTool("");
    refreshReadingHighlights();
  }
}
sceneContent.addEventListener("pointerup",event=>{
  if (event.button===0) saveReadingHighlight();
});
document.addEventListener("keyup",event=>{
  if (event.key==="Shift") saveReadingHighlight();
  if (event.key==="Escape" && !document.querySelector("dialog[open]")) setReadingTool("");
});

// Remember bookmarks in the browser and resolve their positions when text reflows.
const readingBookmarksKey = "plotlines.readingBookmarks";
const readingBookmarks = new Map();
try {
  const saved = JSON.parse(localStorage.getItem(readingBookmarksKey)??"{}");
  for (const [id,offsets] of Object.entries(saved??{})) {
    if (Array.isArray(offsets)) readingBookmarks.set(id,offsets.filter(offset=>(Number.isSafeInteger(offset)&&offset>=0)||(typeof offset==="string"&&/^break:\d+$/.test(offset))));
  }
} catch { /* Use an empty bookmark collection if storage is unavailable. */ }
function saveReadingBookmarks() {
  try { localStorage.setItem(readingBookmarksKey,JSON.stringify(Object.fromEntries(readingBookmarks))); }
  catch { status("Could not save reading bookmarks in this browser."); }
}
function characterRect(node,index) {
  const range = document.createRange();
  range.setStart(node,index);
  range.setEnd(node,index+1);
  return Array.from(range.getClientRects()).find(rect=>rect.height>0&&(rect.width>0||node.data[index]==="\n"));
}
function readingLineAt(draft,x,y) {
  const nativeCaret = document.caretPositionFromPoint?.(x,y);
  const caret = nativeCaret??document.caretRangeFromPoint?.(x,y);
  const node = nativeCaret?caret.offsetNode:caret?.startContainer;
  const index = nativeCaret?caret.offset:caret?.startOffset;
  if (node?.nodeType===Node.TEXT_NODE && draft.contains(node)) {
    for (const candidate of [index,index-1]) {
      if (candidate<0 || candidate>=node.length) continue;
      const rect = characterRect(node,candidate);
      if (!rect || y<rect.top-3 || y>rect.bottom+3) continue;
      const prefix = document.createRange();
      prefix.selectNodeContents(draft);
      prefix.setEnd(node,candidate);
      return {offset:prefix.toString().length,rect};
    }
  }
  // Empty editor lines are often represented by a break with no text node.
  const breaks = draft.querySelectorAll("br");
  for (let i=0;i<breaks.length;i++) {
    const rect = breaks[i].getBoundingClientRect();
    if (rect.height && y>=rect.top-3 && y<=rect.bottom+3) return {offset:"break:"+i,rect};
  }
}
function bookmarkRect(draft,offset) {
  if (typeof offset==="string") {
    const rect = draft.querySelectorAll("br")[Number(offset.slice(6))]?.getBoundingClientRect();
    return rect?.height?rect:undefined;
  }
  const walker = document.createTreeWalker(draft,NodeFilter.SHOW_TEXT);
  for (let node=walker.nextNode();node;node=walker.nextNode()) {
    if (offset<node.length) return characterRect(node,offset);
    offset -= node.length;
  }
}
function addReadingRibbon(target,rect,offset) {
  const ribbon = document.createElement("span");
  ribbon.className = "reading-ribbon";
  ribbon.setAttribute("aria-hidden","true");
  if (rect) {
    if (offset===undefined) ribbon.dataset.preview = "";
    else ribbon.dataset.offset = offset;
    ribbon.style.setProperty("--ribbon-top",((rect.top+rect.bottom)/2-target.getBoundingClientRect().top)+"px");
  }
  target.append(ribbon);
}
function refreshReadingBookmarks() {
  for (const ribbon of sceneContent.querySelectorAll(".reading-ribbon")) ribbon.remove();
  const markedSummaries = new Set();
  for (const draft of sceneContent.querySelectorAll(".reading-draft")) {
    const offsets = readingBookmarks.get(draft.dataset.readingScene);
    if (!offsets?.length) continue;
    const chapter = draft.closest(".reading-chapter");
    const scene = draft.closest(".reading-scene");
    const collapsed = !chapter.open?chapter:!scene.open?scene:null;
    if (collapsed) {
      const length = draft.textContent.length;
      const breaks = draft.querySelectorAll("br").length;
      const hasBookmark = offsets.some(offset=>typeof offset==="string"?Number(offset.slice(6))<breaks:offset<length);
      if (hasBookmark) markedSummaries.add(collapsed.querySelector("summary"));
      continue;
    }
    for (const offset of offsets) {
      const rect = bookmarkRect(draft,offset);
      if (rect) addReadingRibbon(draft,rect,offset);
    }
  }
  for (const summary of markedSummaries) addReadingRibbon(summary);
}
function ribbonOnLine(draft,rect) {
  const mid = (rect.top+rect.bottom)/2;
  return Array.from(draft.querySelectorAll(".reading-ribbon[data-offset]")).find(ribbon=>{
    const y = ribbon.getBoundingClientRect().top;
    return Math.abs(y-mid)<Math.min(rect.height*.6,12);
  });
}
function clearReadingPreview() {
  sceneContent.querySelector(".reading-ribbon[data-preview]")?.remove();
}
sceneContent.addEventListener("pointermove",event=>{
  clearReadingPreview();
  const draft = event.target.closest(".reading-draft");
  if (!draft || sceneContent.dataset.readingTool!=="bookmark" || event.pointerType==="touch" || event.buttons) return;
  const line = readingLineAt(draft,event.clientX,event.clientY);
  if (line && !ribbonOnLine(draft,line.rect)) addReadingRibbon(draft,line.rect);
});
sceneContent.addEventListener("pointerleave",clearReadingPreview);
sceneContent.addEventListener("click",event=>{
  const draft = event.target.closest(".reading-draft");
  const mode = sceneContent.dataset.readingTool;
  if (!draft || (mode!=="bookmark" && mode!=="erase") || event.button!==0 || !window.getSelection()?.isCollapsed) return;
  const ribbon = event.target.closest(".reading-ribbon[data-offset]");
  const {clientX:x,clientY:y} = event;
  if (mode==="erase" && !ribbon && eraseReadingHighlight(draft,x,y)) return;
  const line = ribbon?null:readingLineAt(draft,x,y);
  const existing = ribbon??(line && ribbonOnLine(draft,line.rect));
  if (mode==="bookmark" ? !line || existing : !existing) return;

  const id = draft.dataset.readingScene;
  const offsets = readingBookmarks.get(id)??[];
  const next = mode==="erase"?offsets.filter(offset=>String(offset)!==existing.dataset.offset):[...offsets,line.offset];
  if (next.length) readingBookmarks.set(id,next);
  else readingBookmarks.delete(id);
  saveReadingBookmarks();
  setReadingTool("");
  refreshReadingBookmarks();
});
new ResizeObserver(refreshReadingBookmarks).observe(sceneContent);
sceneContent.addEventListener("click",event=>{
  if (event.defaultPrevented || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const summary = event.target.closest("summary");
  const box = summary?.parentElement;
  if (!box?.matches("details[data-collapse-key]") || event.target.closest("button,a,input,select,textarea")) return;
  if (typeof box.animate!=="function") return;
  event.preventDefault();

  const previous = boxAnimations.get(box);
  const open = !(previous?.open??box.open);
  const start = box.getBoundingClientRect().height;
  const scenes = box.querySelector(":scope > .chapter-body > .chapter-scenes");
  const startOpacity = scenes && box.open?Number(getComputedStyle(scenes).opacity):0;
  previous?.animation.cancel();
  previous?.fade?.cancel();
  box.open = open;
  const end = box.getBoundingClientRect().height;
  box.open = true;
  box.toggleAttribute("data-collapsing",!open);
  const timing = {duration:220,easing:"ease-in-out"};
  const animation = box.animate([
    {height:start+"px",overflow:"clip"},
    {height:end+"px",overflow:"clip"},
  ],timing);
  const fade = scenes?.animate([{opacity:startOpacity},{opacity:open?1:0}],{...timing,fill:"both"});
  boxAnimations.set(box,{animation,fade,open});
  rememberBoxes([box]);
  animation.onfinish = ()=>{
    if (boxAnimations.get(box)?.animation!==animation) return;
    box.open = open;
    box.removeAttribute("data-collapsing");
    fade?.cancel();
    boxAnimations.delete(box);
  };
});
sceneContent.addEventListener("toggle",event=>{
  if (event.target.matches("details[data-collapse-key]")) {
    rememberBoxes([event.target]);
    if (tab==="Reading") refreshReadingBookmarks();
  }
},true);
window.addEventListener("pagehide",()=>{
  rememberBoxes(sceneContent.querySelectorAll("details[data-collapse-key]"));
});

// Rich-text toolbar state, selection, and draft autosaving.
let ideasRange, pendingIdeasSize, ideasSizeCaret;
function showIdeasSize(size) {
  const label = size.replace("pt"," pt");
  const summary = $("#ideas-font-size summary");
  summary.firstElementChild.textContent=label;
  summary.setAttribute("aria-label","Font size: "+label);
  for (const option of sceneContent.querySelectorAll("[data-idea-size]")) {
    option.setAttribute("aria-current",String(option.dataset.ideaSize===size));
  }
}
function updateIdeasToolbar() {
  const notes = $("#rich-text-document"), selection = window.getSelection();
  if (!notes || !selection?.rangeCount || !notes.contains(selection.getRangeAt(0).commonAncestorContainer)) return;
  ideasRange = selection.getRangeAt(0).cloneRange();
  const atPendingCaret = ideasRange.collapsed && ideasSizeCaret &&
    ideasRange.startContainer===ideasSizeCaret.startContainer && ideasRange.startOffset===ideasSizeCaret.startOffset;
  const anchor = selection.anchorNode;
  const element = anchor?.nodeType===1?anchor:anchor?.parentElement;
  const pixels = parseFloat(window.getComputedStyle(element??notes).fontSize);
  showIdeasSize(atPendingCaret?pendingIdeasSize:Math.round(pixels*.75)+"pt");
  for (const control of sceneContent.querySelectorAll("[data-format][aria-pressed]")) {
    control.setAttribute("aria-pressed",String(document.queryCommandState(control.dataset.format)));
  }
  const color = paletteColor(document.queryCommandValue("foreColor"))??ideaColors.Black;
  for (const swatch of sceneContent.querySelectorAll(".color-swatch")) {
    swatch.setAttribute("aria-pressed",String(swatch.dataset.color===color));
  }
}
function saveRichText(notes) {
  if (pendingIdeasSize) {
    // Native editing inserts a legacy size marker, which is replaced with the exact point size.
    for (const marker of notes.querySelectorAll('font[size="7"], span[style*="font-size"]')) {
      if (marker.tagName==="FONT" || ["xxx-large","-webkit-xxx-large"].includes(marker.style.fontSize)) {
        marker.removeAttribute("size");
        marker.style.fontSize=pendingIdeasSize;
      }
    }
  }
  const html = cleanIdeasHtml(notes.innerHTML);
  let saved = true;
  if (tab==="Writing") {
    const scene = find("scenes",writingScene);
    if (html!==(scene.draftHtml??"")) {
      const scenes = state.scenes.map(item=>item===scene?{...item,draftHtml:html}:item);
      saved = commit({...state,scenes},{refresh:false});
    }
  } else {
    const ideas = notes.innerText;
    if (html!==state.ideasHtml || ideas!==state.ideas) {
      saved = commit({...state,ideas,ideasHtml:html},{refresh:false});
    }
  }
  updateIdeasToolbar();
  return saved;
}
document.addEventListener("selectionchange",updateIdeasToolbar);
sceneContent.addEventListener("input",event=>{
  if (event.target.id==="rich-text-document") saveRichText(event.target);
  const detailsForm = event.target.closest("#writing-details-form");
  if (!detailsForm) return;
  const values = new FormData(detailsForm);
  const scene = find("scenes",writingScene);
  const title = values.get("title").trim()||scene.title;
  const updated = {...scene,title,summary:values.get("summary"),cast:values.getAll("cast")};
  const scenes = state.scenes.map(item=>item===scene?updated:item);
  if (!commit({...state,scenes},{refresh:false}) || title===scene.title) return;
  const chapter = $("#writing-chapter");
  const selector = $("#writing-scene");
  const chapterNumber = chapter.value?chapter.selectedIndex+1:undefined;
  selector.options[selector.selectedIndex].textContent = sceneNumber(selector.selectedIndex,chapterNumber)+" "+title;
  $("#writing-scene-status button").outerHTML = statusBadge("scene",updated);
});
sceneContent.addEventListener("focusout",event=>{
  const input = event.target;
  if (input.matches('#writing-details-form input[name="title"]') && !input.value.trim()) {
    input.value = find("scenes",writingScene).title;
  }
});
sceneContent.addEventListener("submit",event=>{
  if (event.target.id==="writing-details-form") event.preventDefault();
});
sceneContent.addEventListener("mousedown",event=>{
  if (event.target.closest("[data-format], .color-swatch, .ideas-size, #special-characters")) event.preventDefault();
});
sceneContent.addEventListener("click",event=>{
  const menu = $("#ideas-font-size");
  if (!menu) return;
  if (event.target.closest("#special-characters")) {
    menu.open = false;
    updateIdeasToolbar();
    const notes = $("#rich-text-document");
    if (!ideasRange || !notes.contains(ideasRange.commonAncestorContainer)) {
      ideasRange = document.createRange();
      ideasRange.selectNodeContents(notes);
      ideasRange.collapse(false);
    }
    characterMapDialog.showModal();
    return;
  }
  const size = event.target.closest("[data-idea-size]")?.dataset.ideaSize;
  if (ideaSizes.includes(size)) {
    menu.open=false;
    pendingIdeasSize=size;
    applyIdeasFormat("fontSize","7");
    ideasSizeCaret=ideasRange?.collapsed?ideasRange.cloneRange():undefined;
    showIdeasSize(size);
    return;
  }
  if (!event.target.closest(".ideas-size")) menu.open=false;
  const color = event.target.closest(".color-swatch")?.dataset.color;
  if (Object.values(ideaColors).includes(color)) return applyIdeasFormat("foreColor",color);
  const format = event.target.closest("[data-format]")?.dataset.format;
  if (["bold","italic","underline","strikeThrough","subscript","superscript","removeFormat","insertUnorderedList","indent","outdent"].includes(format)) applyIdeasFormat(format);
});
sceneContent.addEventListener("keydown",event=>{
  if (event.key!=="Escape" || !$("#ideas-font-size")?.open) return;
  $("#ideas-font-size").open=false;
  $("#ideas-font-size summary").focus();
});
const characterMapDialog = $("#character-map-dialog");
const characterGroups = {
  "Punctuation": "‘’“”«»‹›–—…•·¡¿§¶†‡",
  "Accented letters": "àáâãäåæçèéêëìíîïñòóôõöøœùúûüýÿßÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÑÒÓÔÕÖØŒÙÚÛÜÝŸ",
  "Greek letters": "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρσςτυφχψωΆΈΉΊΌΎΏΪΫάέήίόύώϊϋΐΰ",
  "Math and numbers": "±×÷≠≈≤≥∞√∑∏∫∆πΩ°¼½¾¹²³",
  "Currency and symbols": "$¢£€¥₹₩₽©®™✓★☆←↑→↓↔",
};
characterMapDialog.querySelector(".character-map").innerHTML = Object.entries(characterGroups).map(([label,characters])=>
  '<section><h3>'+esc(label)+'</h3><div class="character-map-grid">'+Array.from(characters,character=>{
    const code = "U+"+character.codePointAt(0).toString(16).toUpperCase().padStart(4,"0");
    return '<button type="button" data-character="'+esc(character)+'" title="'+code+'">'+esc(character)+'</button>';
  }).join("")+'</div></section>'
).join("");
characterMapDialog.addEventListener("click",event=>{
  const symbol = event.target.closest("[data-character]");
  if (!symbol) return;
  characterMapDialog.close();
  applyIdeasFormat("insertText",symbol.dataset.character);
});
function applyIdeasFormat(command,value=null) {
  const notes = $("#rich-text-document");
  notes.focus();
  if (ideasRange && notes.contains(ideasRange.commonAncestorContainer)) {
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(ideasRange);
  }
  if (command==="removeFormat") {
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed || !notes.contains(selection.getRangeAt(0).commonAncestorContainer)) return;
    pendingIdeasSize = undefined;
    ideasSizeCaret = undefined;
  }
  document.execCommand(command,false,value);
  saveRichText(notes);
}
sceneContent.addEventListener("paste",event=>{
  if (!event.target.closest("#rich-text-document") || !event.clipboardData) return;
  event.preventDefault();
  document.execCommand("insertText",false,event.clipboardData.getData("text/plain"));
});
sceneContent.addEventListener("drop",event=>{
  if (event.target.closest("#rich-text-document")) event.preventDefault();
});
const reorderRow = "[data-scene], details[data-chapter]";
let draggedRow, dropRow, selectedGrip;
function clearDropMarker() {
  dropRow?.classList.remove("drop-before","drop-after","drop-into");
  dropRow = undefined;
}
function clearSceneDrag() {
  clearDropMarker();
  draggedRow?.classList.remove("scene-dragging");
  draggedRow = undefined;
}
function clearReorderSelection() {
  selectedGrip?.setAttribute("aria-pressed","false");
  selectedGrip = undefined;
}
sceneContent.addEventListener("click",event=>{
  const grip = event.target.closest(".scene-grip");
  if (!grip) {
    if (selectedGrip) {
      clearReorderSelection();
      status("");
    }
    return;
  }
  event.preventDefault();
  const target = grip.closest(reorderRow);
  const source = selectedGrip?.isConnected ? selectedGrip.closest(reorderRow) : null;
  clearReorderSelection();
  if (source===target) return status("");
  if (canReorder(source,target)) {
    const following = Boolean(source.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING);
    return reorderItem(source,target,following,true);
  }
  selectedGrip = grip;
  grip.setAttribute("aria-pressed","true");
  status(tab==="Storyboard" && target.hasAttribute("data-scene") ?
    "Select another scene’s reorder handle to move this scene." :
    "Select another reorder handle in this list to move the item.");
});
sceneContent.addEventListener("keydown",event=>{
  if (event.key !== "Escape" || !selectedGrip) return;
  clearReorderSelection();
  status("");
});
sceneContent.addEventListener("dragstart",event=>{
  const grip = event.target.closest(".scene-grip");
  if (!grip || !event.dataTransfer) return;
  clearReorderSelection();
  draggedRow = grip.closest(reorderRow);
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain",draggedRow.dataset.scene || draggedRow.dataset.chapter);
  const row = draggedRow, bounds = row.getBoundingClientRect();
  event.dataTransfer.setDragImage(row,event.clientX-bounds.left,event.clientY-bounds.top);
  requestAnimationFrame(()=>{ if (draggedRow===row) row.classList.add("scene-dragging"); });
});
function canReorder(source,target) {
  if (!source || !target || source===target) return false;
  if (tab==="Storyboard" && source.hasAttribute("data-scene")) {
    return target.hasAttribute("data-scene") || target.hasAttribute("data-chapter");
  }
  return source.parentElement===target.parentElement;
}
function sceneDropTarget(event) {
  if (!draggedRow) return;
  const selector = draggedRow.hasAttribute("data-chapter") ? "details[data-chapter]" :
    tab==="Storyboard" ? reorderRow : "[data-scene]";
  const row = event.target.closest(selector);
  if (canReorder(draggedRow,row)) return row;
}
function afterMidpoint(event,row) {
  const bounds = row.getBoundingClientRect();
  return event.clientY >= bounds.top+bounds.height/2;
}
sceneContent.addEventListener("dragover",event=>{
  const row = sceneDropTarget(event);
  clearDropMarker();
  if (!row) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  dropRow = row;
  const intoChapter = draggedRow.hasAttribute("data-scene") && row.hasAttribute("data-chapter");
  row.classList.add(intoChapter?"drop-into":afterMidpoint(event,row)?"drop-after":"drop-before");
});
sceneContent.addEventListener("dragleave",event=>{
  if (!dropRow?.contains(event.relatedTarget)) clearDropMarker();
});
sceneContent.addEventListener("drop",event=>{
  const row = sceneDropTarget(event);
  if (!row) return clearSceneDrag();
  event.preventDefault();
  const source = draggedRow;
  clearSceneDrag();
  reorderItem(source,row,afterMidpoint(event,row));
});
sceneContent.addEventListener("dragend",clearSceneDrag);
function cycleStatus(type,id) {
  const next = structuredClone(state);
  const item = next[types[type]].find(item=>item.id===id);
  if (!item) return;
  item.stage = nextStage(item.stage??stages[0]);
  if (tab==="Writing") {
    if (commit(next,{refresh:false})) {
      const statusControl = $("#writing-scene-status");
      statusControl.querySelector("button").outerHTML = statusBadge(type,item);
      statusControl.querySelector("button").focus();
    }
    return;
  }
  if (!commit(next)) return;
  Array.from(document.querySelectorAll('[data-action="cycle-status"]')).find(b=>b.dataset.type===type && b.dataset.id===id)?.focus();
}
const deleteStoryDialog = $("#delete-story-dialog");
const deleteStoryInput = $("#delete-story-input");
const confirmDeleteStory = $("#confirm-delete-story");
const deleteStoryError = $("#delete-story-error");
$("#delete-story").addEventListener("click",()=>{
  deleteStoryInput.value = "";
  confirmDeleteStory.disabled = true;
  deleteStoryError.hidden = true;
  deleteStoryDialog.showModal();
});
$("#cancel-delete-story").addEventListener("click",()=>deleteStoryDialog.close());
$("#delete-story-form").addEventListener("submit",event=>event.preventDefault());
deleteStoryInput.addEventListener("input",()=>{
  confirmDeleteStory.disabled = deleteStoryInput.value!=="delete";
});
confirmDeleteStory.addEventListener("click",()=>{
  if (!deleteStoryDialog.open || deleteStoryInput.value!=="delete") return;
  if (!commit(fresh())) {
    deleteStoryError.hidden = false;
    return;
  }
  mapFocus = "";
  closedBoxes.clear();
  saveClosedBoxes();
  readingBookmarks.clear();
  saveReadingBookmarks();
  deleteStoryDialog.close();
  status("Story deleted. You can start fresh.");
});
function exportFilename(title, extension, time=new Date()) {
  const name = title.toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s]/gu,"").trim().replace(/\s+/g,"-");
  const numericParts = [time.getMonth()+1,time.getDate(),time.getHours(),time.getMinutes()];
  const timestamp = String(time.getFullYear()).padStart(4,"0")+
    numericParts.map(part=>String(part).padStart(2,"0")).join("");
  return (name||"plotlines-backup")+"_"+timestamp+"."+extension;
}

// Convert scene markup to OpenDocument styles and package the manuscript.
const odtMimeType = "application/vnd.oasis.opendocument.text";
function odtText(value) {
  // XML 1.0 excludes control characters other than tabs and line endings.
  return esc(value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,""))
    .replace(/ +|\r\n?|\n|\t/g,token=>{
      if (token==="\t") return "<text:tab/>";
      if (token[0]!==" ") return "<text:line-break/>";
      return '<text:s text:c="'+token.length+'"/>';
    });
}
function odtDraft(html,styleName) {
  const template = document.createElement("template");
  template.innerHTML = html;
  const inlineProperties = {
    B:{"fo:font-weight":"bold"}, STRONG:{"fo:font-weight":"bold"},
    I:{"fo:font-style":"italic"}, EM:{"fo:font-style":"italic"},
    U:{"style:text-underline-style":"solid","style:text-underline-type":"single"},
    SUB:{"style:text-position":"sub 58%"}, SUP:{"style:text-position":"super 58%"},
  };

  function blocks(nodes,format={"fo:font-size":"12pt"},depth=0) {
    const output = [];
    const paragraphStyle = depth?styleName("paragraph",{"fo:margin-left":(depth*.25)+"in"}):"";
    let line = "";
    function flush() {
      if (!line) return;
      const attribute = paragraphStyle?' text:style-name="'+paragraphStyle+'"':"";
      output.push("<text:p"+attribute+">"+line+"</text:p>");
      line = "";
    }
    function walk(node,properties) {
      if (node.nodeType===3) {
        const text = odtText(node.nodeValue);
        if (text) line += '<text:span text:style-name="'+styleName("text",properties)+'">'+text+"</text:span>";
        return;
      }
      if (node.nodeType!==1) return;
      const tag = node.tagName;
      if (tag==="BR") {
        line += "<text:line-break/>";
        return;
      }
      if (tag==="UL" || tag==="OL") {
        flush();
        const listStyle = tag==="UL"?"Bullets":"Numbered";
        const items = Array.from(node.children).filter(item=>item.tagName==="LI").map(item=>
          "<text:list-item>"+(blocks(item.childNodes,properties,depth)||"<text:p/>")+"</text:list-item>"
        ).join("");
        if (items) output.push('<text:list text:style-name="'+listStyle+'">'+items+"</text:list>");
        return;
      }
      if (tag==="DIV" || tag==="P" || tag==="BLOCKQUOTE") {
        flush();
        const indent = depth+Number(tag==="BLOCKQUOTE");
        const blank = node.childNodes.length===1 && node.firstChild.tagName==="BR";
        output.push((blank?"":blocks(node.childNodes,properties,indent))||"<text:p/>");
        return;
      }
      const color = paletteColor(node.getAttribute("color")||node.style.color);
      const size = node.style.fontSize;
      const next = {...properties,...inlineProperties[tag]};
      if (tag==="S" || tag==="STRIKE" || node.style.textDecorationLine.split(" ").includes("line-through")) {
        next["style:text-line-through-style"] = "solid";
        next["style:text-line-through-type"] = "single";
      }
      if (color) next["fo:color"] = color;
      if (savedIdeaSizes.has(size)) next["fo:font-size"] = size;
      for (const child of node.childNodes) walk(child,next);
    }
    for (const node of nodes) walk(node,format);
    flush();
    return output.join("");
  }
  return blocks(template.content.childNodes);
}
function manuscriptOdt() {
  const styles = new Map();
  const styleName = (family,properties) => {
    const attributes = Object.entries(properties).map(([name,value])=>name+'="'+value+'"').join(" ");
    const key = family+":"+attributes;
    if (!styles.has(key)) {
      const name = "P"+(styles.size+1);
      styles.set(key,{name,xml:'<style:style style:name="'+name+'" style:family="'+family+'"><style:'+family+
        '-properties '+attributes+'/></style:style>'});
    }
    return styles.get(key).name;
  };
  const heading = (title,level,size) => {
    const name = styleName("text",{"fo:font-weight":"bold","fo:font-size":size+"pt"});
    return '<text:h text:outline-level="'+level+'"><text:span text:style-name="'+name+'">'+odtText(title)+'</text:span></text:h>';
  };
  const body = manuscriptChapters().map(chapter=>heading(chapter.title,1,16)+
    chapter.scenes.map((scene,index)=>heading(sceneNumber(index,chapter.number)+" "+scene.title,2,13)+
      odtDraft(scene.draftHtml??"",styleName)).join("")
  ).join("")||"<text:p/>";
  const listStyles = [["Bullets","bullet",'text:bullet-char="•"'],["Numbered","number",'style:num-format="1" style:num-suffix="."']]
    .map(([name,kind,attributes])=>'<text:list-style style:name="'+name+'">'+Array.from({length:10},(_,index)=>{
      const level = index+1;
      return '<text:list-level-style-'+kind+' text:level="'+level+'" '+attributes+'><style:list-level-properties text:space-before="'+
        (level*.25)+'in" text:min-label-width="0.2in"/></text:list-level-style-'+kind+'>';
    }).join("")+'</text:list-style>').join("");
  const xml = '<?xml version="1.0" encoding="UTF-8"?>';
  const content = xml+'<office:document-content office:version="1.2"'+
    ' xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"'+
    ' xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0"'+
    ' xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0"'+
    ' xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0">'+
    '<office:automatic-styles>'+Array.from(styles.values(),style=>style.xml).join("")+listStyles+
    '</office:automatic-styles><office:body><office:text>'+body+'</office:text></office:body></office:document-content>';
  const manifest = xml+'<manifest:manifest manifest:version="1.2" xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0">'+
    '<manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="'+odtMimeType+'"/>'+
    '<manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/></manifest:manifest>';
  return storedZip([["mimetype",odtMimeType],["content.xml",content],["META-INF/manifest.xml",manifest]]);
}
function storedZip(files) {
  const encode = new TextEncoder();
  const parts = [], directory = [];
  let offset = 0, directorySize = 0;
  for (const [path,contents] of files) {
    const name = encode.encode(path), bytes = encode.encode(contents);
    let crc = 0xffffffff;
    for (const byte of bytes) {
      crc ^= byte;
      for (let bit=0;bit<8;bit++) crc = (crc>>>1)^((crc&1)?0xedb88320:0);
    }
    crc = (crc^0xffffffff)>>>0;
    // Method zero stores files verbatim. ODF requires this for the first mimetype entry.
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0,0x04034b50,true);
    local.setUint16(4,20,true);
    local.setUint16(12,33,true);
    local.setUint32(14,crc,true);
    local.setUint32(18,bytes.length,true);
    local.setUint32(22,bytes.length,true);
    local.setUint16(26,name.length,true);
    parts.push(local.buffer,name,bytes);

    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0,0x02014b50,true);
    central.setUint16(4,20,true);
    central.setUint16(6,20,true);
    central.setUint16(14,33,true);
    central.setUint32(16,crc,true);
    central.setUint32(20,bytes.length,true);
    central.setUint32(24,bytes.length,true);
    central.setUint16(28,name.length,true);
    central.setUint32(42,offset,true);
    directory.push(central.buffer,name);
    offset += local.byteLength+name.length+bytes.length;
    directorySize += central.byteLength+name.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,files.length,true);
  end.setUint16(10,files.length,true);
  end.setUint32(12,directorySize,true);
  end.setUint32(16,offset,true);
  return new Blob([...parts,...directory,end.buffer],{type:odtMimeType});
}
function downloadExport(contents,type,filename) {
  const url = URL.createObjectURL(new Blob([contents],{type}));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
document.addEventListener("click",event=>{
  if(event.defaultPrevented) return;
  const target=event.target.closest("[data-action]");
  if(!target) return;
  const {action,id}=target.dataset;
  if(action==="randomize-name") return randomizeCharacterName();
  if(action==="add-scene-character") return addCharacterFromScene();
  if(action==="cycle-status") {
    event.preventDefault();
    return cycleStatus(target.dataset.type,id);
  }
  if(action==="tab") {
    const draft = tab==="Writing" && $("#rich-text-document");
    if (draft && !saveRichText(draft)) return;
    clearReorderSelection();
    status("");
    tab=id;
    render();
    $("nav [aria-current]").focus();
    return;
  }
  if(action==="map-focus") {
    mapFocus = mapFocus===id?"":id;
    render();
    $("#map-focus")?.focus();
    return;
  }
  if(action==="project" || Object.hasOwn(types,action)) {
    if(action==="chapter" && target.matches("details") && event.target.closest("summary")) return;
    event.preventDefault();
    openEditor(action,id);
    if (target.dataset.focus) $('#fields [name="'+target.dataset.focus+'"]')?.focus();
    return;
  }
  if(action==="chapter-scene") return openEditor("scene","",id);
  if(action==="import") $("#import-file").click();
  if(action==="about") return $("#about-dialog").showModal();
  if(action==="export") return $("#export-dialog").showModal();
  if (action==="export-plot" || action==="export-odt") {
    const odt = action==="export-odt";
    const contents = odt?manuscriptOdt():JSON.stringify(state,null,2);
    const type = odt?odtMimeType:"application/octet-stream";
    downloadExport(contents,type,exportFilename(state.project.title,odt?"odt":"plot"));
    $("#export-dialog").close();
  }
});
document.addEventListener("change",event=>{
  const {id,value} = event.target;
  if (id==="writing-chapter" || id==="writing-scene") {
    const draft = $("#rich-text-document");
    if (draft && !saveRichText(draft)) {
      event.target.value = id==="writing-chapter"?writingChapter:writingScene;
      return;
    }
    if (id==="writing-chapter") writingChapter = value;
    else writingScene = value;
    render();
    $("#"+id).focus();
    return;
  }
  if(id !== "map-focus") return;
  mapFocus = event.target.value;
  render();
  $("#map-focus")?.focus();
});

// Validate a .plot backup before asking to replace the current story.
const importDialog = $("#import-dialog");
let pendingBackup;
importDialog.addEventListener("close",()=>{
  if (!importDialog.open) pendingBackup = undefined;
});
$("#confirm-import").addEventListener("click",()=>{
  if (!importDialog.open || !pendingBackup) return;
  if (!commit(pendingBackup)) {
    $("#import-error").hidden = false;
    return;
  }
  pendingBackup = undefined;
  importDialog.close();
  status("Backup restored.");
});
$("#import-file").addEventListener("change",async event=>{
  const file=event.target.files[0];
  event.target.value="";
  if(!file) return;
  try {
    if (!/\.plot$/i.test(file.name)) throw Error("Choose a .plot backup file.");
    const backup=validate(JSON.parse(await file.text()));
    pendingBackup = backup;
    $("#import-description").textContent = "Replace the current story with “"+backup.project.title+"” from this backup?";
    $("#import-error").hidden = true;
    importDialog.showModal();
  } catch(error) {status(error instanceof SyntaxError?"This .plot backup could not be read.":error.message);}
});
render();
