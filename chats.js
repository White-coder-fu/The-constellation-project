import fs from "fs";
import path from "path";
// npm install @xenova/transformers



const folder = "./jsons"; // folder containing the 20 files

let allMessages = [];

for (const file of fs.readdirSync(folder)) {
  if (!file.endsWith(".json")) continue;

  const data = JSON.parse(
    fs.readFileSync(path.join(folder, file), "utf8")
  );

  // Instagram export format
  if (data.messages && data.messages[0]?.sender_name) {
    const cleaned = data.messages
      .filter(msg => msg.content)
      .map(msg => ({
        timestamp: msg.timestamp_ms,
        author: msg.sender_name,
        message: msg.content
      }));

    allMessages.push(...cleaned);
  }

  // Already-cleaned format
  else if (Array.isArray(data)) {
    allMessages.push(...data);
  }

  // Wrapped already-cleaned format
  else if (data.messages && data.messages[0]?.author) {
    allMessages.push(...data.messages);
  }
}
function parseWhatsappTimestamp(str) {
  const [datePart, timePart] = str.split(", ");

  const [day, month, year] = datePart.split("/").map(Number);

  let [time, period] = timePart.trim().split(/\s+/);
  let [hours, minutes] = time.split(":").map(Number);

  period = period.toLowerCase();

  if (period === "pm" && hours !== 12) hours += 12;
  if (period === "am" && hours === 12) hours = 0;

  return new Date(
    year,
    month - 1,
    day,
    hours,
    minutes
  ).getTime();
}

allMessages = allMessages.map(msg => ({
  ...msg,
  timestamp:
    typeof msg.timestamp === "string"
      ? parseWhatsappTimestamp(msg.timestamp)
      : msg.timestamp
}));

const messages2024 = allMessages.filter(msg => {
  return new Date(msg.timestamp).getFullYear() === 2024;
});


// Optional: sort chronologically
// allMessages.sort(
//   (a, b) =>
//     new Date(a.date.split("/").reverse().join("-")) -
//     new Date(b.date.split("/").reverse().join("-"))
// );

// fs.writeFileSync(
//   "all_messages.json",
//   JSON.stringify(allMessages, null, 2)
// );

// console.log(`Saved ${allMessages.length} messages`);

//monthly messages

const monthlyMessages = {};

for (const msg of allMessages) {
  const d = new Date(msg.timestamp);

  const key =
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0");

  monthlyMessages[key] = (monthlyMessages[key] || 0) + 1;
}

//daily messages

const dailyMessages = {};

for (const msg of allMessages) {
  const d = new Date(msg.timestamp);

  const key = d.toISOString().split("T")[0];

  dailyMessages[key] =
    (dailyMessages[key] || 0) + 1;
}



//most messages in a day

let maxDay = null;
let maxCount = 0;

for (const [day, count] of Object.entries(dailyMessages)) {
  if (count > maxCount) {
    maxCount = count;
    maxDay = day;
  }
}

console.log(maxDay, maxCount);

//author stats

// const authorStats = {"rishabh":0,
//   "akshara":0
// };

// for (const msg of allMessages) {
//   if(msg.author=="Rishabh" || msg.author=='rishabh....'){
//     authorStats["rishabh"]++;
//   }
//   else{
//     authorStats["akshara"]++;
//   }
// }
const authorStats ={};
for (const msg of allMessages) {

  const d = new Date(msg.timestamp);

  const month =
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0");
if(!authorStats[month]){
  authorStats[month]={};
}

    if(msg.author=="Rishabh" || msg.author=='rishabh....'){
      if(!authorStats[month]["rishabh"]){
        authorStats[month]["rishabh"]=0;
      }
      
    authorStats[month]["rishabh"]++;
  }
  else{
    if(!authorStats[month]["akshara"]){
        authorStats[month]["akshara"]=0;
      }
    authorStats[month]["akshara"]++
  }

  
}




const authorchartData = Object.entries(authorStats)
  .map(([month, authors]) => ({
    month,
    ...authors
  }));

 

console.log(authorchartData)

export {authorchartData}


//longest gap

let longestGap = 0;
let gapStart = null;
let gapEnd = null;

for (let i = 1; i < allMessages.length; i++) {
  const gap =
    allMessages[i].timestamp -
    allMessages[i - 1].timestamp;

  if (gap > longestGap) {
    longestGap = gap;
    gapStart = allMessages[i - 1].timestamp;
    gapEnd = allMessages[i].timestamp;
  }
}
console.log(longestGap)


//number of words exchanged

const totalWords =
  allMessages.reduce(
    (sum,msg) =>
      sum +
      msg.message.split(/\s+/).length,
    0
  );

console.log(totalWords)

const completeStats = {
  "allMessages":allMessages,
  "totalMessages":allMessages.length,
  "mostMessagesByDay ":maxDay,
  "dailyMessagesCount":dailyMessages,
  "authorChartData":authorchartData,
  "longestGap":longestGap,
  "wordsCount":totalWords
}



fs.writeFileSync(
  "./stats.json",
  JSON.stringify(completeStats, null, 2)
);



