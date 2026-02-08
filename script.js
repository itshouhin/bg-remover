// ===== CONFIG =====
const API_KEY = "e50226cbb16d63195d6ed188e772c9fe7703a01fc8910fb99d6dda07a67fa145876c2392b9acb7efdde1faa9c6966ccc";
// ==================


document.addEventListener("DOMContentLoaded", () => {

  console.log("JS Loaded");

  const imageInput = document.getElementById("imageInput");
  const previewImage = document.getElementById("previewImage");

  const removeBtn = document.getElementById("removeBtn");

  const loader = document.getElementById("loader");

  const result = document.getElementById("result");
  const outputImage = document.getElementById("outputImage");

  const downloadBtn = document.getElementById("downloadBtn");

  const uploadText = document.getElementById("uploadText");


  /* Preview */

  imageInput.addEventListener("change", () => {

    const file = imageInput.files[0];

    if (!file) return;

    previewImage.src = URL.createObjectURL(file);
    previewImage.style.display = "block";

    uploadText.style.display = "none";

  });


  /* Remove Background */

  removeBtn.addEventListener("click", async () => {

    if (!imageInput.files.length) {
      alert("Please upload an image first!");
      return;
    }

    loader.style.display = "block";
    result.classList.add("hidden");


    const formData = new FormData();
    formData.append("image_file", imageInput.files[0]);


    try {

      const response = await fetch(
        "https://clipdrop-api.co/remove-background/v1",
        {
          method: "POST",
          headers: {
            "x-api-key": API_KEY
          },
          body: formData
        }
      );


      if (!response.ok) {
        throw new Error("API Error");
      }


      const blob = await response.blob();
      const url = URL.createObjectURL(blob);


      outputImage.src = url;

      downloadBtn.href = url;
      downloadBtn.download = `no-bg-${Date.now()}.png`;


      result.classList.remove("hidden");


    } catch (err) {

      console.error(err);
      alert("Failed to remove background");

    } finally {

      loader.style.display = "none";

    }

  });

});
