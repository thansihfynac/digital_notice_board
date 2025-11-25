
async function loadStats(){
    const r = await fetch('/api/method/digital_notice_board.api.get_dashboard');
    const data = await r.json();
    document.getElementById('stats').innerHTML = JSON.stringify(data.message);
}
loadStats();
setInterval(loadStats,30000);
