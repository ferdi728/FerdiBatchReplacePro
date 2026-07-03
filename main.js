const { entrypoints } = require("uxp");
const fs = require("uxp").storage.localFileSystem;

let psdFile = null;
let imagesFolder = null;
let outputFolder = null;

entrypoints.setup({
    panels: {
        mainPanel: {

            create() {
                console.log("Panel created");
            },

            show() {

                const status = document.getElementById("status");

                const btnTemplate = document.getElementById("btnTemplate");
                const btnImages = document.getElementById("btnImages");
                const btnOutput = document.getElementById("btnOutput");
                const btnStart = document.getElementById("btnStart");

                // Prevent duplicate listeners
                btnTemplate.onclick = null;
                btnImages.onclick = null;
                btnOutput.onclick = null;
                btnStart.onclick = null;

                // PSD
                btnTemplate.onclick = async () => {
                    try {
                        psdFile = await fs.getFileForOpening();

                        if (psdFile) {
                            status.textContent = "PSD: " + psdFile.name;
                        } else {
                            status.textContent = "No PSD selected";
                        }

                    } catch (e) {
                        alert(e.message);
                    }
                };

                // Images
                btnImages.onclick = async () => {
                    try {
                        imagesFolder = await fs.getFolder();

                        if (imagesFolder) {
                            status.textContent = "Images Folder Selected";
                        }

                    } catch (e) {
                        alert(e.message);
                    }
                };

                // Output
                btnOutput.onclick = async () => {
                    try {
                        outputFolder = await fs.getFolder();

                        if (outputFolder) {
                            status.textContent = "Output Folder Selected";
                        }

                    } catch (e) {
                        alert(e.message);
                    }
                };

                // START
                btnStart.onclick = () => {

                    if (!psdFile) {
                        alert("Select PSD Template first.");
                        return;
                    }

                    if (!imagesFolder) {
                        alert("Select Images Folder first.");
                        return;
                    }

                    if (!outputFolder) {
                        alert("Select Output Folder first.");
                        return;
                    }

                    status.textContent = "Ready to start batch.";

                    alert("SUCCESS!\n\nAll selections are complete.");
                };

            }
        }
    }
});