const table = document.getElementById("sampleTable");
let cnt = 0;
function insert_Row() {
    //Write your code here
	cnt++;
	const tr = document.createElement("tr");

	const td1 = document.createElement("td");
	td1.innerText = `New Cell ${cnt}`; 
	cnt++;

	const td2 = document.createElement("td");
	td2.innerText = `New Cell ${cnt}`; 

	tr.append(td1,td2);
	table.prepend(tr);
}
