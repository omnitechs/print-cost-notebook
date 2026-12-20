import {depositedMass} from './print-mass.ts';
export function estimate(input) {
  const {volumeCm3,densityGcm3,skinCm3,infillPercent,pricePerKg,extraGrams,hours,watts,pricePerKwh,machinePerHour,setup,quantity}=input;
  const mass=depositedMass(volumeCm3,densityGcm3,skinCm3,infillPercent);
  if(mass?.estimate==null || !Number.isSafeInteger(quantity) || quantity<1 ||
     ![pricePerKg,extraGrams,hours,watts,pricePerKwh,machinePerHour,setup].every(v=>Number.isFinite(v)&&v>=0))
    throw new RangeError('Check volume, shell, density, infill, quantity and costs');
  const grams=mass.estimate+extraGrams;
  const material=grams*pricePerKg/1000;
  const energy=hours*watts*pricePerKwh/1000;
  const machine=hours*machinePerHour;
  const batch=setup+quantity*(material+energy+machine);
  if(!Number.isFinite(batch)) throw new RangeError('Cost overflow');
  return {grams,material,energy,machine,batch,unit:batch/quantity};
}
