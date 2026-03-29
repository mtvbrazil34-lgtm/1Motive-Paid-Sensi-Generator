function generate() {
    const type = document.getElementById("type").value;
    const playstyle = document.getElementById("playstyle").value;
    const pref = document.getElementById("pref").value;

    const pcSection = document.getElementById("pcSection");
    const loading = document.getElementById("loading");
    pcSection.style.display = (type === "pc") ? "block" : "none";

    // Show loading
    loading.style.display = "block";

    // Safe random
    function safeRand(min,max){
        min = Math.max(0,Math.floor(min));
        max = Math.min(200,Math.floor(max));
        return Math.floor(Math.random()*(max-min+1))+min;
    }

    // Device power simulation
    const devicePower = {
        samsung:["low","mid","high"],
        xiaomi:["low","mid","high"],
        oppo:["low","mid","high"],
        tecno:["low","mid"],
        pixel:["mid","high"],
        zte:["low","mid"],
        iphone:["high"],
        tablet:["high"]
    };
    let power = "mid";
    if(devicePower[type]) {
        const list = devicePower[type];
        power = list[Math.floor(Math.random()*list.length)];
    }

    // PC values
    const xValues=[2.1,2.3,2.5,2.7,2.9,3.1,3.3,3.5,3.7,3.9];
    const yValues=[1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8];
    const rawConfigs=["88088","21058","400202","80103450","948816458","800021002","80800080","102421058","808016450","148816450","158816450","838816450","807488066","807488082","7488066","58016450"];

    // Extra settings
    let extra = "";
    if(type==="iphone"){
        const styles=["Single","Refined","Precise"];
        extra="Gliding Cursor: 120 ("+styles[Math.floor(Math.random()*3)]+")";
    } else if(type==="pc"){
        const x=xValues[Math.floor(Math.random()*xValues.length)];
        const y=yValues[Math.floor(Math.random()*yValues.length)];
        extra="Emulator → X: "+x+" | Y: "+y;
        let configs=[];
        for(let i=0;i<3;i++) configs.push(rawConfigs[Math.floor(Math.random()*rawConfigs.length)]);
        document.getElementById("pcTweaks").innerText="Configs: "+configs.join(" | ")+"\n\n• Raw Input ON\n• No Mouse Acceleration\n• 60+ FPS Stable";
    } else{
        let dpiBase=700;
        if(power==="low") dpiBase=850;
        if(power==="mid") dpiBase=750;
        if(power==="high") dpiBase=650;
        extra="DPI: "+(dpiBase+Math.floor(Math.random()*150))+" ("+power.toUpperCase()+" Device)";
    }

    // Sensitivity ranges
    let min,max;
    if(pref==="low"){min=40;max=110;}
    else if(pref==="mid"){min=90;max=160;}
    else{min=140;max=200;}

    if(power==="low"){min+=10;max+=10;}
    if(power==="high"){min-=10;max-=10;}

    if(playstyle==="freestyle"){min+=10;max+=10;}
    if(playstyle==="sniper"){min-=10;max-=10;}

    let general=safeRand(min,max);
    let redDot=safeRand(min+10,max);
    let twoX=safeRand(min,max);
    let fourX=safeRand(min-20,max-10);
    let fire=safeRand(50,70);

    // Animate numbers
    function animateValue(id,start,end,duration){
        let obj=document.getElementById(id);
        let range=end-start;
        let stepTime=Math.max(Math.floor(duration/range),1);
        let current=start;
        obj.innerText=obj.innerText.split(':')[0]+': '+current;
        let timer=setInterval(()=>{
            current++;
            obj.innerText=obj.innerText.split(':')[0]+': '+current;
            if(current>=end) clearInterval(timer);
        },stepTime);
    }

    setTimeout(()=>{
        loading.style.display="none";
        document.getElementById("extraResult").innerText=extra;
        animateValue("generalResult",0,general,500);
        animateValue("redDotResult",0,redDot,500);
        animateValue("twoXResult",0,twoX,500);
        animateValue("fourXResult",0,fourX,500);
        animateValue("fireResult",0,fire,500);
    },800);
}