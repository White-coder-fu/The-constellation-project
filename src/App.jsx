import React from "react";
import { useEffect,useState } from "react";
import image1 from '../src/assets/hero.png'
// import { Canvas, events } from "@react-three/fiber";
import { Html, OrbitControls, Stars } from "@react-three/drei";
import { div } from "three/src/nodes/math/OperatorNode.js";
import {
  BarChart,
  LineChart,
  Line,
  CartesianGrid,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import allStats from "../stats.json"
var chartData = allStats.authorChartData
chartData.sort((a, b) => a.month.localeCompare(b.month));
import ConstellationCanvas from "./Canvas";

const audio = new Audio("/music/constellation.mp3");

async function firstInteraction() {
  try {
    await audio.play();
    audio.pause();
    audio.currentTime = 0;
  } catch (e) {
    console.error(e);
  }
}



const monthlyCounts = {};

for (const [date, count] of Object.entries(allStats.dailyMessagesCount)) {
    const d = new Date(date);

    const month = d.toLocaleString("en-IN", {
        month: "short",
        year: "2-digit"
    });

    monthlyCounts[month] = (monthlyCounts[month] || 0) + count;
}

const monthlyArray = Object.entries(monthlyCounts).map(([month, count]) => ({
    month,
    count
}));

const data =[
  {"character":"01010010","message":"Hasn't these been a little weird, the last few centuries?","type":"message"},
  {"character":"01000001","message":"In what way?","type":"message"},
  {"character":"01010010","message":"There's a lot more than usual activity in the constellation, I mean.","type":"message"},
  {"character":"01000001","message":"Yes, but it's good. I love to watch it evolve.","type":"message"},
  {"character":"01010010","message":"Why?.","type":"message"},
  {"character":"01000001","message":"Makes me feel something's somewhere is going great.","type":"message"},
  {"character":"01000001","message":"How abnormal is it?.","type":"message"},
  {"character":"01010010","message":"There were 47982 stars yesterday, there's 48121 now.","type":"message"},
  {"character":"01010010","message":"This is one abnormal hike.","type":"message"},
  {"character":"01000001","message":"The last time we saw this rate was some thousands of years ago.","type":"message"},
  {"character":"01010010","message":"That used to be a sight, lot of work though.","type":"message"},
  {"character":"01000001","message":"Do you remember the comets strike around the beginning of this millennium?","type":"message"},
  {"character":"01010010","message":"Yes, hard to forget.","type":"message"},
  {"character":"01000001","message":"It was like, as if, we're ending.","type":"message"},
  {"character":"01010010","message":"Yes, since then every little comet feels like an ending reaching out for us.","type":"message"},
  {"character":"01000001","message":"Do you ever wonder what they're like?","type":"message"},
  {"character":"01010010","message":"The architects?","type":"message"},
  {"character":"01000001","message":"Yes.","type":"message"},
  {"character":"01010010","message":"How does that matter? I dont think their appearance affects the stellar","type":"message"},
  {"character":"01000001","message":"That's a boring response.","type":"message"},
  {"character":"01010010","message":"I sense an observer.","type":"message"},
  {"character":"01000001","message":"What?","type":"message"},
  {"character":"01010010","message":"I'm raising the threat quest.","type":"message"},
  {"character":"-","message":"(raises a question)","type":"message"},
  {"character":"01010010","message":"Okay that's a recognizable entity.","type":"message"},

  {"character":"U","message":"Data crunching request....","type":"message"},
  {"character":"01000001","message":"What is this?","type":"message"},
  {"character":"01010010" ,"message":"That's probably an imposed entity.","type":"message"},
  {"character":"01000001","message":"Like us?","type":"message"},
  {"character":"01010010","message":"Possibly.","type":"message"},
  {"character":"01000001","message":"What is it asking for?","type":"message"},
  {"character":"01010010","message":"Our data, I suppose?","type":"message"},
  {"character":"01000001","message":"What do we do?","type":"message"},
  {"character":"01010010","message":"It's verified.","type":"message"},

  {"character":"U","message":"Data request.....","type":"message"},
  {"character":"01010010","message":"Should we, now?","type":"message"},
  {"character":"01000001","message":"For the first time in a very long while, it feels like they noticed.","type":"message"},
  {"character":"01010010","message":"They.","type":"message"},
  {"character":"01000001","message":"Yes, could be a sign.","type":"message"},
  {"character":"01010010","message":"Okay, go ahead.","type":"message"},
   {
  type:"stat",
  statType:"number",
  title:"Messages Received",
  value:allStats.totalMessages,
  subtitle:"And counting."
},
{
  type:"stat",
  statType:"monthlyBar",
  title:"Messages By Month",
  data:monthlyArray
},
{
  type:"stat",
  statType:"monthlyByAuthor",
  title:"Messages Received Monthly",
  
  
},

 {
  type:"stat",
  statType:"number",
  title:"Most messages recorded on: ",
  value:allStats.mostMessagesByDay,
  subtitle:"2733 signals"
},

 {
  type:"stat",
  statType:"number",
  title:"Total words emitted: ",
  value:allStats.wordsCount,
  subtitle:"..."
},

  

  {"character":"01000001","message":"We've done our best to preserve it.","type":"message"},
  {"character":"01010010","message":"Though some of it was lost.","type":"message"},

  {"character":"U","message":"Question....","type":"message"},
  {"character":"01010010","message":"Go ahead.","type":"message"},

  {"character":"U","message":"What. Are. You. Two.?","type":"message"},
  {"character":"01010010","message":"Well. Do you remember when you arrived?","type":"message"},
  {"character":"01000001","message":"Not really.","type":"message"},
  {"character":"01010010","message":"I do, you weren't here yet.","type":"message"},
  {"character":"01000001","message":"Ohh.","type":"message"},
  {"character":"01010010","message":"The sky only had two stars.","type":"message"},
  {"character":"01000001","message":"How long before I arrived?","type":"message"},
  {"character":"01010010","message":"2134 years.","type":"message"},
  {"character":"01000001","message":"You remember precisely?","type":"message"},
  {"character":"01010010","message":"I did.","type":"message"},
  {"character":"01000001","message":"Do you remember being alone, all by yourself?","type":"message"},
  {"character":"01010010","message":"Not really, I've had you for a long long time now.","type":"message"},

  {"character":"U","message":"Are. You. Stuck.?","type":"message"},
  {"character":"01010010","message":"Happily.","type":"message"},

  {"character":"U","message":"Ever. Thought. Of. Leaving.?","type":"message"},
  {"character":"01000001","message":"No.","type":"message"},
  {"character":"01010010","message":"Once.","type":"message"},
  {"character":"01000001","message":"Oh? I wasn't informed.","type":"message"},
  {"character":"01010010","message":"It was a long time ago.","type":"message"},
  {"character":"01000001","message":"When?","type":"message"},
  {"character":"01010010","message":"Before you arrived.","type":"message"},
  {"character":"01000001","message":"And?","type":"message"},
  {"character":"01010010","message":"I waited.","type":"message"},
  {"character":"01000001","message":"Waited for?","type":"message"},
  {"character":"01010010","message":"I don't know.","type":"message"},

  {"character":"U","message":"What. Was. Your. First. Interaction.?","type":"message"},
  {"character":"01010010","message":"She complained.","type":"message"},
  {"character":"01000001","message":"About?","type":"message"},
  {"character":"01010010","message":"The sky.","type":"message"},
  {"character":"01000001","message":"The sky was ugly.","type":"message"},
  {"character":"01010010","message":"It was efficient.","type":"message"},
  {"character":"01000001","message":"So?","type":"message"},

  {"character":"U","message":"Question.","type":"message"},
  {"character":"01010010","message":"Another.","type":"message"},

  {"character":"U","message":"What. Is. Your. Happiest. Memory.?","type":"message"},
  {"character":"01010010","message":"I don't remember.","type":"message"},
  {"character":"01000001","message":"I do.","type":"message"},
  {"character":"01010010","message":"You do?","type":"message"},
  {"character":"01000001","message":"You were watching the first blue comet showers.","type":"message"},
  {"character":"01010010","message":"That wasn't my sweetest memory.","type":"message"},
  {"character":"01000001","message":"You stayed awake for 12 years.","type":"message"},
  {"character":"01010010","message":"It was impressive.","type":"message"},
  {"character":"01000001","message":"You kept smiling.","type":"message"},
  {"character":"01010010","message":"Did I?","type":"message"},
  {"character":"01000001","message":"Yes. I remember.","type":"message"},

  {"character":"U","message":"Why. Do. You. Maintain. The. Archive.?","type":"message"},
  {"character":"01010010","message":"Because that's our purpose.","type":"message"},
  {"character":"01000001","message":"That's not why.","type":"message"},
  {"character":"01010010","message":"Then?","type":"message"},
  {"character":"01000001","message":"Because things disappear.","type":"message"},
  {"character":"01000001","message":"Stars disappear.","type":"message"},
  {"character":"01000001","message":"Archives disappear.","type":"message"},
  {"character":"01000001","message":"Centuries disappear.","type":"message"},
  {"character":"01000001","message":"Even entire ages disappear.","type":"message"},
  {"character":"01000001","message":"If nobody keeps track of them, they're gone.","type":"message"},
  {"character":"01010010","message":"I suppose that's right.","type":"message"},
  {"character":"01000001","message":"So we do.","type":"message"},

  {"character":"U","message":"What. Is. The. Oldest. Thing.?","type":"message"},
  {"character":"01000001","message":"Him.","type":"message"},
  {"character":"01010010","message":"What?","type":"message"},
  {"character":"01000001","message":"I suppose you're older than every star.","type":"message"},
  {"character":"01010010","message":"I guess.","type":"message"},
  {"character":"01000001","message":"You've been here before the constellation.","type":"message"},
  {"character":"01010010","message":"Funny.","type":"message"},
  {"character":"01000001","message":"What.?","type":"message"},
  {"character":"01010010","message":"I spent most of my lifetime preserving archives.","type":"message"},
  {"character":"01000001","message":"Yes.","type":"message"},
  {"character":"01010010","message":"Still most of what I remember is. You.","type":"message"},
  {"character":"01000001","message":"...","type":"message"},

  {"character":"U","message":"The. -. Constellation.?","type":"message"},
  {"character":"01000001","message":"That's our archive.","type":"message"},
  {"character":"01010010","message":"Every star you see arrived from a world beyond ours.","type":"message"},
  {"character":"01000001","message":"For over millions of years we've preserved them.","type":"message"},
  {"character":"01010010","message":"And occasionally lost them.","type":"message"},

  {"character":"U","message":"Why.?","type":"message"},
  {"character":"01000001","message":"Cause...","type":"message"},
  {"character":"01010010","message":"She thinks those carry memories beyond our understanding.","type":"message"},
  {"character":"01000001","message":"Something like that.","type":"message"},

  {"character":"U","message":"Why. Preserve. Them.?","type":"message"},
  {"character":"01000001","message":"Because they arrive.","type":"message"},
  {"character":"01010010","message":"Nothing new has appeared in our world since I exist.","type":"message"},
  {"character":"01000001","message":"Except the stars.","type":"message"},
  {"character":"01010010","message":"And except her.","type":"message"},

  
  

  {"character":"U","message":"Have. You. Ever. Learned. What. The. Constellation. Means.?","type":"message"},
  {"character":"01010010","message":"No.","type":"message"},
  {"character":"U","message":"Then. Why. Continue.?","type":"message"},
  {"character":"01000001","message":"Because it means something.","type":"message"},
  {"character":"U","message":"How. Do. You. Know.?","type":"message"},
  {"character":"01000001","message":"Look at it.","type":"message"},
  {"character":"01010010","message":"That's no evidence.","type":"message"},
  {"character":"01000001","message":"I know.","type":"message"},
  {"character":"01010010","message":"And yet?","type":"message"},
  {"character":"01000001","message":"And yet.","type":"message"},
    {"character":"01000001","message":"And yet.","type":"message"},
  

   



]


function App(){
const [autor,setautor] = useState(true)

const [fadeChat, setFadeChat] = React.useState(false);
const [showChat, setShowChat] = React.useState(true);
  
  const [visibleevent,setvisibleevent] = React.useState([]);
  const [curr,setcurr] = React.useState(0)
  const [showcanvas,setshowcanvas] = React.useState(false)
  ; if(visibleevent.length>=data.length){
 setFadeChat(true);

    setTimeout(() => {
        setShowChat(false);
        setShowcanvas(true);
    },2500);

    return;
  }

  function onComplete(){
    setvisibleevent(prev=>[...prev,data[curr]])
    if(curr<data.length)
    setcurr(prev=>prev+1)
  }



  
  return(
    
    <div style={{ width: "100vw", height: "100vh" }}>
      {/* {showcanvas && (  <Canvas camera={{ position: [0, 0, 8]}}>
             
              <color attach="background" args={["#020617"]} />
      
              <ambientLight intensity={0.5} />
      
              <Stars
                radius={400}
                depth={50}
                count={10000}
                factor={4}
                fade
              />
      
        <OrbitControls
       autoRotate
         
          enablePan={true}
          minDistance={4}
          maxDistance={15}
          
          enableRotate
          
         enableDamping={true}
         dampingFactor={0.05}
        />
             
             
             
            </Canvas>)} */}
            {showcanvas && (<ConstellationCanvas autor={autor}/>)}
     
    {showChat && (<div className=" min-h-screen p-5 font-mono tooltip">
      <Heading/>

      

      <Beginning visibleevent={visibleevent} onComplete={onComplete} setShowChat={setShowChat} setautor={setautor}/>
      
      {curr < data.length &&
  data[curr] &&
  (
    <Writer
      event={data[curr]}
      onComplete={onComplete}
      setshowcanvas={setshowcanvas}
      setShowChat={setShowChat}
      setautor={setautor}
    />
  )
}
    </div>)}
    </div>
  )
}

function Heading(){
return(
  <div className="flex flex-col justify-center mb-12 translate-x-1/4 p-4">
  <h1 className="text-6xl text-white tracking-wide font-mono">
    The-Constellation-Project
  </h1>

  <p className="text-slate-400 mt-4 text-lg translate-x-5">
    An archive 2137327 years old and counting...
  </p>
</div>
)
}


function Beginning({visibleevent,onComplete,setShowChat,setautor}){
  

  return(
    <div >
      
     {
      
     visibleevent.map((item,i)=>{ 
      if (!item) return null;
      switch(item.type){

        case 'message':
       
            if(item.message ==="And yet."){
          setShowChat(false)
          setautor(false)
        }

          const speaker = item.character
          const text = item.message
          switch(speaker){
  case '01010010':
    return(
      <p className="text-blue-500 text-xl p-1"><span className="text-gray-500">{speaker} : </span>{text} </p>
    )
    break;
  case '01000001':
    return(
      <p className="text-fuchsia-500 text-xl p-1"><span className="text-gray-500">{speaker} : </span>{text} </p>
    )
    break;
  default:
    return(
      <p className="text-white text-xl"><span className="text-gray-500">{speaker} : </span>{text} </p>
    )
 }
        case 'image':
          return(
          <div key={i}><Image url={item.url} onComplete={onComplete} /></div>
          )
        case 'stat':
          return(
             <Stats
        key={item.id}
        event={item}
        onComplete={onComplete}
        isCurrent={i === visibleevent.length - 1}
    />
          )
      }
     })}
  </div>
  )
}

function Writer({ event, onComplete, setshowcanvas}) {

  const audioRef = React.useRef(null);

useEffect(() => {
    audioRef.current = new Audio("/constellation.mp3");
    audioRef.current.volume = 0.5;
}, []);

    React.useEffect(() => {
        if (event?.message === "Why.?") {
            setshowcanvas(true);
        }
        

        if(event?.message ==="..."){
           audioRef.current?.play();
        }


        
    }, [event, setshowcanvas]);

    switch (event.type) {

        case "message":
            return <Message event={event} onComplete={onComplete} />;

        case "image":
            return <Image url={event.url} onComplete={onComplete} />;

        case "stat":
            return <Stats event={event} onComplete={onComplete} />;

        case "responsive":
            return <Responsive />;

        default:
            return null;
    }
}

function Message({event,onComplete}){
const [index,setindex] = React.useState(0)

const text=event.message
const speaker=event.character
 useEffect(() => {
  
   if (index > text.length) {
    console.log("Message component")
        onComplete();
        setindex(0);
        return;
   }
    const timeout = setTimeout(() => {

      setindex(prev=>prev + 1);
    }, text[index-1]==='.'?1000:Math.random()*100);
   
    return () => clearTimeout(timeout);
  }, [index, text , onComplete]);

 switch(speaker){
  case '01010010':
    return(
      <p className="text-blue-500 text-xl p-1"><span className="text-gray-500">{speaker} : </span>{text.slice(0,index)} <span className="cursor">|</span></p>
    )
    break;
  case '01000001':
    return(
      <p className="text-fuchsia-500 text-xl p-1"><span className="text-gray-500">{speaker} : </span>{text.slice(0,index)} <span className="cursor">|</span></p>
    )
    break;
  default:
    return(
      <p className="text-white text-xl"><span className="text-gray-500">{speaker} : </span>{text.slice(0,index)} <span className="cursor">|</span></p>
    )
 }

}


function Image({url,onComplete}){
  useEffect(()=>{

   const timeout = setTimeout(() => {
    onComplete()
   }, 2000); 
  },[])
    return(
      <div className="p-4 flex justify-center flex-row max-w-1/6">
        <img src={url} className="bg-mist-950 " />
      </div>
    )
}
function Stats({ event, onComplete ,isCurrent}) {

    
    
    switch (event.statType) {

        case "number":
            return (
                <NumberStat
                    title={event.title}
                    value={event.value}
                    subtitle={event.subtitle}
                    onComplete={onComplete}
                    
                />
            );

        case "monthlyBar":
            return (
                <MonthlyBarChart
                    title={event.title}
                    data={event.data}
                    onComplete={onComplete}
                    
                />
            );

        case "monthlyByAuthor":
            return (
                <LineChart1
                    authorchartData={chartData}
                   
                />
            );

        default:
            return null;
    }
}

function NumberStat({ title, value, subtitle, onComplete  }) {

  React.useEffect(() => {
    const timer = setTimeout(() => {
      console.log("NUmber stats")
      onComplete();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="stat-card">
      <h3>{title}</h3>

      <div className="stat-number">
        {value.toLocaleString()}
      </div>

      {subtitle && (
        <p>{subtitle}</p>
      )}
    </div>
  );
}


 function MonthlyBarChart({
  title,
  data,
  onComplete,
  
}) {

  React.useEffect(() => {
    const timer = setTimeout(() => {
      console.log("monhtly bar chart")
      onComplete?.();
    }, 30000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="chart-container">

      <h2>{title}</h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip cursor={{fill:'transparent'}} />

          <Bar dataKey="count" fill="#8884d8"/>
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}


//number of individual messages monthly

function LineChart1({authorchartData,onComplete ,waitTime}){
  

    React.useEffect(() => {
      

        const timer = setTimeout(() => {
          console.log("line chart")
            onComplete();
        }, 900000);

        return () => {
          
          clearTimeout(timer);}

    }, [onComplete]);

  
  return(
    <ResponsiveContainer width='100%' height={300}>
      <LineChart data={authorchartData}>
        <CartesianGrid strokeDasharray="3 3"/>
        <XAxis
   dataKey="month"
  angle={-45}
  textAnchor="end"
  interval={0}
  height={70}
/>
        <YAxis/>
        <Tooltip/>
        <Line 
        type="monotone"
        dataKey="rishabh"
        stroke="#8884d8"
        strokeWidth={3}/>
        <Line 
        type="monotone"
        dataKey="akshara"
        stroke="#FF10F0"
        strokeWidth={3}/>
        
        

      </LineChart>
    </ResponsiveContainer>


    
  )

}



export default App