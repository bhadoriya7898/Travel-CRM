// async function urlToFile(url, filename) {
//   const response = await fetch(url);
//   const blob = await response.blob();
//   const fileType = blob.type || 'image/jpeg'; // fallback
//   return new File([blob], filename, { type: fileType });
// }

// export {urlToFile}

async function urlToFile(url, filename) {
  const response = await fetch(url);
  const blob = await response.blob();

  // Get file extension from MIME type
  const fileType = blob.type || 'image/jpeg';
  const extension = fileType.split('/')[1] || 'jpg';

  // If no filename provided, extract from URL or generate a default one
  const defaultName =
    filename ||
    url.split('/').pop()?.split('?')[0] || // get last part of URL before query params
    `pixabay_${Date.now()}.${extension}`;

  return new File([blob], defaultName, { type: fileType });
}

const getFileNameFromUrl = (url) =>{
  return url.split('/').pop()?.split('?')[0]
}

export { urlToFile ,getFileNameFromUrl};
