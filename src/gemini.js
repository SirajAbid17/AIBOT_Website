const api_url = `${import.meta.env.VITE_GEMINI_API_URL}?key=${import.meta.env.VITE_GEMINI_API_KEY}`;

export async function generateresponse(userData, prompt) {
  if (!prompt || prompt.trim() === "") {
    return "Please enter a prompt!";
  }

  const parts = [{ text: prompt }];

  if (userData.data) {
    parts.push({
      inline_data: {
        mime_type: userData.mime_type,
        data: userData.data,
      },
    });
  }

  const Requestoption = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      }
    }),
  };

  try {
    const response = await fetch(api_url, Requestoption);
    const data = await response.json();

    console.log("API Response:", data);

    if (data.error) {
      return "API Error: " + data.error.message;
    }

    const apiresponse =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from model";

 
    return apiresponse;

  } catch (error) {
    console.log("Fetch Error:", error);
    return "Something went wrong connecting to the API.";
  }
}