// Shared device database helpers. The catalog is loaded from data/devices.json.
async function getDeviceCatalog(){const response=await fetch('data/devices.json');if(!response.ok)throw new Error('Could not load device catalog');return response.json()}
function flattenDeviceCatalog(catalog){return catalog.brands.flatMap(brand=>brand.models.map(model=>({...model,brand:brand.brand}))) }
