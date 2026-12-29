const records = [];   // array: a list

function markAttendance(roll, name) {
    const already = records.find(r => r.roll === roll);
    if (already) {
        return name + " is already marked";
    }
    records.push({ roll: roll, name: name });   // object: related details
    return name + " marked present";
}

console.log(markAttendance("12", "Ravi"));
console.log(markAttendance("15", "Priya"));
console.log(markAttendance("12", "Ravi"));
console.log(records);