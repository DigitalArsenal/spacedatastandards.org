import assert from "node:assert/strict";
import * as flatbuffers from "flatbuffers";
import { SKI, SKIT } from "../lib/js/SKI/SKI.js";
import { SKIBandT } from "../lib/js/SKI/SKIBand.js";

// #162: a picture in the camera plane carries its pixel values, and says when it was computed and not taken.
describe("SKI pixel values", () => {
  const trip = (record) => {
    const b = new flatbuffers.Builder(256);
    SKI.finishSKIBuffer(b, record.pack(b));
    const bytes = new flatbuffers.ByteBuffer(b.asUint8Array());
    assert.equal(SKI.bufferHasIdentifier(bytes), true);
    return SKI.getRootAsSKI(bytes);
  };

  it("keeps every band's values, wavelength and scale", () => {
    const values = [0, 1, 40000, 65535, 7, 8];
    const record = Object.assign(new SKIT(), {
      FRAME_WIDTH_PIXELS: 3, FRAME_HEIGHT_PIXELS: 2, IS_SIMULATED: true,
      BANDS: [0.48, 0.56].map((um, i) => Object.assign(new SKIBandT(), {
        WAVELENGTH_UM: um, BANDWIDTH_UM: 0.06, QUANTITY: "radiance", UNITS: "W/(m2 sr um)", SCALE_FACTOR: 0.01 * (i + 1), VALUES: values,
      })),
    });
    const got = trip(record);
    assert.equal(got.IS_SIMULATED(), true);
    assert.equal(got.bandsLength(), 2);
    for (const i of [0, 1]) {
      const band = got.BANDS(i);
      assert.deepEqual([...band.valuesArray()], values);
      assert.equal(band.valuesLength(), got.FRAME_WIDTH_PIXELS() * got.FRAME_HEIGHT_PIXELS());
      assert.ok(Math.abs(band.WAVELENGTH_UM() - [0.48, 0.56][i]) < 1e-6);
      assert.ok(Math.abs(band.SCALE_FACTOR() - 0.01 * (i + 1)) < 1e-6);
      assert.equal(band.UNITS(), "W/(m2 sr um)");
    }
  });

  it("reads a record without pictures as a real one with no bands and a scale of 1", () => {
    const got = trip(new SKIT());
    assert.equal(got.IS_SIMULATED(), false);
    assert.equal(got.bandsLength(), 0);
    assert.equal(trip(Object.assign(new SKIT(), { BANDS: [new SKIBandT()] })).BANDS(0).SCALE_FACTOR(), 1);
  });
});
