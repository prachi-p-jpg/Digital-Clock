function updateClock(){
    const now=new Date();
    let hours=now.getHours();
    let minutes=now.getMinutes();
    let seconds=now.getSeconds();
    let monthDay=now.getDate();
    let monthNum=now.getMonth();
    let year=now.getFullYear();
    let weekDay=now.getDay();
    let ampm="AM";
    if(hours>=12){
        ampm="PM";
        hours=hours-12;
    }
    if(hours==0){
        hours=12;
    }
    hours=hours<10?"0"+hours:hours;
    minutes=minutes<10?"0"+minutes:minutes;
    seconds=seconds<10?"0"+seconds:seconds;
    document.getElementById("time").innerText=`${hours}:${minutes}:${seconds}`;
    document.getElementById("ampm").innerText=ampm;
const months=["January","February","March","April","May","June","July","August","September","October","November","December"];
const days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const monthName= months[monthNum];
const dayName= days[weekDay];
const fullDate=`${dayName}, ${monthDay} ${monthName}, ${year}`;
document.getElementById("date").innerText=fullDate;
}
setInterval(updateClock,1000);

updateClock();