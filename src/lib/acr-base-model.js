/** Base-fee comparison only. Does not model storage overage or replica charges. */
/** @typedef {{name:string,includedGiB:number,dailyUsd:number}} AcrTier */
/** @typedef {{name:string,includedGiB:number,dailyUsd:number,baseUsd:number,eligibility:string}} AcrOption */
/** @returns {{error:string|null, unresolved?:boolean, premiumRequired?:boolean, options:AcrOption[]}} */
export function compareAcrBase(/** @type {AcrTier[]} */ tiers, days, privateLink, replication) {
  if (!Number.isFinite(days) || !Number.isInteger(days) || days < 1 || days > 366) {
    return { error: "Enter a whole number of billing days from 1 to 366.", options: [] };
  }
  if (![privateLink, replication].every(x => ["yes", "no", "unknown"].includes(x))) {
    return { error: "Choose Yes, No, or Not sure for each feature requirement.", options: [] };
  }
  const premiumRequired = privateLink === "yes" || replication === "yes";
  const unresolved = privateLink === "unknown" || replication === "unknown";
  return {
    error: null,
    unresolved,
    premiumRequired,
    options: tiers.map(tier => ({ ...tier, baseUsd: tier.dailyUsd * days,
      eligibility: premiumRequired && tier.name !== "Premium" ? "excluded" : unresolved ? "unconfirmed" : "possible" })),
  };
}