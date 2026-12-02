import AsyncStorage from "@react-native-async-storage/async-storage";

const RECORDS_PREFIX = "fuel_records_";
const SETTINGS_PREFIX = "fuel_settings_";

const DEFAULT_SETTINGS = {
  avgKmPerLtr: 11.0,
  pricePerLtr: 330.0,
};

/**
 * Load saved fuel settings (average km/L and price/L) for a device.
 */
export async function getFuelSettings(deviceId) {
  if (!deviceId) return { ...DEFAULT_SETTINGS };
  try {
    const raw = await AsyncStorage.getItem(`${SETTINGS_PREFIX}${deviceId}`);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return {
      avgKmPerLtr: parseFloat(parsed.avgKmPerLtr) || DEFAULT_SETTINGS.avgKmPerLtr,
      pricePerLtr: parseFloat(parsed.pricePerLtr) || DEFAULT_SETTINGS.pricePerLtr,
    };
  } catch (e) {
    console.warn("getFuelSettings error:", e);
    return { ...DEFAULT_SETTINGS };
  }
}

/**
 * Persist fuel settings (average km/L and price/L) for a device.
 */
export async function saveFuelSettings(deviceId, settings) {
  if (!deviceId) return;
  try {
    const payload = {
      avgKmPerLtr: parseFloat(settings.avgKmPerLtr) || DEFAULT_SETTINGS.avgKmPerLtr,
      pricePerLtr: parseFloat(settings.pricePerLtr) || DEFAULT_SETTINGS.pricePerLtr,
    };
    await AsyncStorage.setItem(
      `${SETTINGS_PREFIX}${deviceId}`,
      JSON.stringify(payload)
    );
    return payload;
  } catch (e) {
    console.warn("saveFuelSettings error:", e);
  }
}

/**
 * Load all saved fuel records for a device (sorted newest first by timestamp).
 */
export async function getFuelRecords(deviceId) {
  if (!deviceId) return [];
  try {
    const raw = await AsyncStorage.getItem(`${RECORDS_PREFIX}${deviceId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  } catch (e) {
    console.warn("getFuelRecords error:", e);
    return [];
  }
}

/**
 * Append a new fuel record to local storage without overwriting previous records.
 * Ready to be swapped with a backend API POST later.
 */
export async function addFuelRecord(deviceId, newRecord) {
  if (!deviceId) return [];
  try {
    const existing = await getFuelRecords(deviceId);
    const record = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      deviceId: String(deviceId),
      type: newRecord.type === "set_current" ? "set_current" : "refuel",
      liters: parseFloat(newRecord.liters) || 0,
      avgKmPerLtr: parseFloat(newRecord.avgKmPerLtr) || DEFAULT_SETTINGS.avgKmPerLtr,
      pricePerLtr: parseFloat(newRecord.pricePerLtr) || DEFAULT_SETTINGS.pricePerLtr,
      odometerKm: parseFloat(newRecord.odometerKm) || 0,
      timestamp: newRecord.timestamp || new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [record, ...existing].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    await AsyncStorage.setItem(
      `${RECORDS_PREFIX}${deviceId}`,
      JSON.stringify(updated)
    );
    return updated;
  } catch (e) {
    console.warn("addFuelRecord error:", e);
    return [];
  }
}

/**
 * Delete a specific fuel record by ID.
 */
export async function deleteFuelRecord(deviceId, recordId) {
  if (!deviceId) return [];
  try {
    const existing = await getFuelRecords(deviceId);
    const updated = existing.filter((r) => r.id !== recordId);
    await AsyncStorage.setItem(
      `${RECORDS_PREFIX}${deviceId}`,
      JSON.stringify(updated)
    );
    return updated;
  } catch (e) {
    console.warn("deleteFuelRecord error:", e);
    return [];
  }
}

/**
 * Calculate remaining fuel, fuel used, and estimated range from saved records
 * and the vehicle's current GPS odometer (in KM).
 */
export function calculateFuelStatus(records, currentOdometerKm, avgKmPerLtr) {
  const avg = parseFloat(avgKmPerLtr) > 0 ? parseFloat(avgKmPerLtr) : DEFAULT_SETTINGS.avgKmPerLtr;
  const currentKm = parseFloat(currentOdometerKm) || 0;

  if (!Array.isArray(records) || records.length === 0) {
    return {
      hasData: false,
      remainingLiters: null,
      estimatedRangeKm: null,
      kmSinceBase: 0,
      fuelUsedLiters: 0,
      lastRecord: null,
    };
  }

  // Sort chronologically (oldest first) to replay from latest "set_current" baseline
  const chronological = [...records].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  let baseIndex = 0;
  for (let i = chronological.length - 1; i >= 0; i--) {
    if (chronological[i].type === "set_current") {
      baseIndex = i;
      break;
    }
  }

  const baseRecord = chronological[baseIndex];
  const baseOdometer = parseFloat(baseRecord.odometerKm) || 0;

  let totalLitersAdded = 0;
  for (let i = baseIndex; i < chronological.length; i++) {
    totalLitersAdded += parseFloat(chronological[i].liters) || 0;
  }

  const kmSinceBase = Math.max(0, currentKm - baseOdometer);
  const fuelUsedLiters = kmSinceBase / avg;
  const remainingLiters = Math.max(0, totalLitersAdded - fuelUsedLiters);
  const estimatedRangeKm = remainingLiters * avg;

  return {
    hasData: true,
    remainingLiters,
    estimatedRangeKm,
    kmSinceBase,
    fuelUsedLiters,
    lastRecord: chronological[chronological.length - 1],
  };
}

