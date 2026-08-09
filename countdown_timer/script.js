const endDate = new Date("23 jun,2026 20:20:00").getTime();
startDate = new Date().getTime();

setInterval(function updateTimer (){
    const now= new Date().getTime();

    const distanceCovered=now-startDate;
    const distancePending=endDate-now;
    // 1 day = 24*60*60*1000 milliseconds
    const oneDayInMs=(24*60*60*1000);
    const oneHourInMs=(60*60*1000);
    const oneMinuteInMs=(60*1000);
    const days=Math.floor(distancePending/oneDayInMs);
    const hrs=Math.floor((distancePending%oneDayInMs)/oneHourInMs);
    const mins=Math.floor((distancePending%oneHourInMs)/oneMinuteInMs);
    const secs=Math.floor((distancePending%oneMinuteInMs)/1000);
    document.getElementById("days").innerHTML=days;
    document.getElementById("hours").innerHTML=hrs;
    document.getElementById("minutes").innerHTML=mins;
    document.getElementById("seconds").innerHTML=secs;

    //calculate width percentage for progress bar
    const totalDistance=endDate-startDate;
    const progressPercentage=(distanceCovered/totalDistance)*100;
    document.getElementById("progress").style.width=progressPercentage+"%";

    if(distancePending<0){
        clearInterval(updateTimer);
        document.getElementById("countdown").innerHTML="<h1>Countdown Expired</h1>";
        document.getElementById("countdown").style.fontSize="1.5rem";
        document.getElementById("countdown").style.color=" rgba(45, 5, 80, 0.74)";
        document.getElementById("progress").style.width="100%";
}

},
2000);