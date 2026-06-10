const URL = "https://teachablemachine.withgoogle.com/models/GiezrWE2Y/";

let model;

async function loadModel() {
  model = await tmImage.load(URL + "model.json", URL + "metadata.json");
}

loadModel();

document.getElementById("imageUpload").addEventListener("change", async (event) => {
  const file = event.target.files[0];

  const img = document.createElement("img");
  img.src = URL.createObjectURL(file);

  img.onload = async () => {
    const prediction = await model.predict(img);

    prediction.sort((a, b) => b.probability - a.probability);

    document.getElementById("result").innerText =
      "Prediction: " + prediction[0].className;
  };
});