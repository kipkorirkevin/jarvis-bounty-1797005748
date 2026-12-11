typescript
const revenue = 1500000;
const growthRate = 0.15;

const decision = revenue > 1000000 && growthRate > 0.2 ? "EXPAND" : revenue > 1000000 && growthRate <= 0.2 ? "HOLD" : "WAIT";

console.log({"decision": "${decision}"});