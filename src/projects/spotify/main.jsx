import React from "react";

function Main() {
  const token =
    "BQC1D9WnD5flaehKeX_Mucm7kSqH5-gEj3jNxUtzu9uZRI3SKTvxM3bt3B4IDeot0rbsg_iwNlbzfp2UzJM5zzrdikma8wcRwt-VaOf1mFwbSipNscmIgNXE4V1_Y8Y6kj6BinUqwNlrP5HXTknK7dtxamT0VL7d6MQ370R_iv9I7_zTl0ykSNvl1PuUeOh0lgCkaJzYzte5Hr1LCCLzxWHadQDArfFthHPtYRYBF3den4G2Tv4ayusJ8rH0nXBVyoq8ny_5fUislLVQVQfyq46RsYxb7fatnfT8Obobd1dtc7M5KOOwSIW3QOAJcNEG";
  async function fetchSpotify(endpoint, method, body) {
    const res = await fetch(`https://api.spotify.com/${endpoint}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method,
      body: JSON.stringify(body),
    });
    return await res.json();
  }
  async function getTopTracks() {
    return (
      await fetchSpotify("v1/me/top/tracks?time_range=long_term&limit=5", "GET")
    ).items;
  }
  async function gettingData() {
    const topTracks = await getTopTracks();
    console.log(
      topTracks?.map(
        ({ name, artists }) =>
          `${name} by ${artists.map((artist) => artist.name).join(", ")}`
      )
    );
  }
  gettingData();
  return (
    <div>
      <h1 className="text-3xl font-semibold text-center">Spotify</h1>
    </div>
  );
}

export default Main;

// CRUD
// C - create - POST
// R - read - GET
// U - update - PATCH / PUT
// D - delete - DELETE
