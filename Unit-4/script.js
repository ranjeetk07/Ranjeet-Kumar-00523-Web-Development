// Unit 4: Separate functions, conditions, event listeners and DOM output.
const first=document.getElementById("a");
const second=document.getElementById("b");
const output=document.getElementById("result");
function readNumbers(){if(first.value.trim()===""||second.value.trim()===""){output.textContent="Please enter both numbers.";return null;}return {x:Number(first.value),y:Number(second.value)};}
function add(x,y){return x+y;}
function subtract(x,y){return x-y;}
function multiply(x,y){return x*y;}
function divide(x,y){if(y===0)return "Division by zero is not allowed.";return x/y;}
function calculate(op){const n=readNumbers();if(!n)return;let answer;if(op==="add")answer=add(n.x,n.y);else if(op==="subtract")answer=subtract(n.x,n.y);else if(op==="multiply")answer=multiply(n.x,n.y);else if(op==="divide")answer=divide(n.x,n.y);output.textContent="Result: "+answer;}
document.querySelectorAll("[data-op]").forEach(button=>button.addEventListener("click",()=>calculate(button.dataset.op)));
document.getElementById("clear").addEventListener("click",()=>{first.value="";second.value="";output.textContent="Your result will appear here.";first.focus();});
