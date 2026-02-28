const API_KEY = "425885492133536"
const API_SECRET = "BAKXlt6eLFNfT0iOSGirH2Wz7hk"
const CLOUD_NAME = "debrkkch7"
const uploadPreset = "saylani-aiHackathon-feb2026"
// const secure_url = 



const url = 'https://api.cloudinary.com/v1_1/debrkkch7/image/upload';
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const files = document.querySelector('[type=file]').files;
  const formData = new FormData();

  for (let i = 0; i < files.length; i++) {
    let file = files[i];
    formData.append('file', file);
    formData.append('upload_preset', 'docs_upload_example_us_preset');

    fetch(url, {
      method: 'POST',
      body: formData,
    })
      .then((response) => {
        return response.text();
      })
      .then((data) => {
        document.getElementById('data').innerHTML += data;
      });
  }
});