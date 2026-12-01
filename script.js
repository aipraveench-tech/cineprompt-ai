
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

generateBtn.addEventListener("click", function () {
    const story = document.getElementById("story").value.trim();

    if (!story) {
        alert("Please enter your story or scene idea!");
        return;
    }

    const shot = document.getElementById("shot").value;
    const camera = document.getElementById("camera").value;
    const lens = document.getElementById("lens").value;
    const lighting = document.getElementById("lighting").value;
    const style = document.getElementById("style").value;
    const ratio = document.getElementById("ratio").value;

    const prompt = `
Create a cinematic video based on the following scene:

SCENE DESCRIPTION:
${story}

CINEMATOGRAPHY:
Camera: ${camera}
Lens: ${lens}
Shot Type: ${shot}
Lighting: ${lighting}

VISUAL STYLE:
${style}
Photorealistic details, realistic textures,
professional cinematic composition,
natural character movements and expressive acting.

VIDEO FORMAT:
Aspect Ratio: ${ratio}
High-quality cinematic image,
professional film color grading,
natural film grain.

IMPORTANT:
Maintain visual consistency throughout the scene.
Avoid unwanted text, subtitles and watermarks.
`;

    document.getElementById("output").value = prompt.trim();
});

copyBtn.addEventListener("click", async function () {
    const output = document.getElementById("output").value;

    if (!output) {
        alert("Generate a prompt first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(output);
        copyBtn.textContent = "✓ Copied Successfully!";
    } catch (error) {
        document.getElementById("output").select();
        alert("Please copy the selected prompt manually.");
    }
});
