function calculateAttendance() {
    let total = parseInt(document.getElementById("total").value);
    let attended = parseInt(document.getElementById("attended").value);
    let required = 75;

    let result = document.getElementById("result");
    let progress = document.getElementById("progress");

    if (total <= 0 || attended < 0 || attended > total) {
        result.innerHTML = "❌ Enter valid numbers.";
        progress.style.width = "0%";
        return;
    }

    let percentage = ((attended / total) * 100).toFixed(2);
    progress.style.width = `${percentage}%`;

    let output = `📊 Attendance: <b>${percentage}%</b><br>`;

    if (percentage < required) {
        progress.style.background = "#ff4d4d";
        let need = Math.ceil(((required / 100) * total - attended) / (1 - required / 100));
        output += `❌ Attend <b>${need}</b> more classes to reach 75%.`;
    } else {
        progress.style.background = "#00ff99";
        let canAbsent = Math.floor((attended / (required / 100)) - total);
        output += `✅ You can bunk <b>${canAbsent}</b> classes safely.`;
    }

    result.innerHTML = output;
}
