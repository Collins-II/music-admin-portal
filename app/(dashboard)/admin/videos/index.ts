export const getYoutubeVideos = async () => {
  const apiKey = process.env.YOUTUBE_API_KEY
  const channelId = process.env.YOUTUBE_CHANNEL_ID
  const apiUrl = process.env.YOUTUBE_URL
  const maxResults = 40;

  try {
    const data = await fetch(
      `${apiUrl}?key=${apiKey}&channelId=${channelId}&order=date&part=snippet&maxResults=${maxResults}`
    );

    if (!data.ok) {
      throw Error("Failed to fetch videos")
    };

    return data.json
    
  } catch (error) {
    throw new Error("An error when fetching  videos!")
  }

};