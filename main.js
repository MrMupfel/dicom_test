import { Niivue } from "@niivue/niivue"
var volumeList = [
{ url: "https://niivue.github.io/niivue-demo-images/mni152.nii.gz" },
];
var nv = new Niivue({ isResizeCanvas: true });
await nv.attachTo("gl");
await nv.loadVolumes(volumeList);

nv.setSliceType(nv.sliceTypeMultiplanar);
nv.setMultiplanarLayout(2);