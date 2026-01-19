export const getFileName = (path) => {
  const pathArr = path.split("/");
  return pathArr[pathArr.length - 1];
};

// export const downloadReceipt = async (url) => {
//   try {
//     console.log("url",url)
//     const response = await axiosInstance.get(url);
//        console.log("response",response)
//     const blob = await response.blob();
//        console.log("blob",blob)
//     const downloadUrl = window.URL.createObjectURL(blob);
//        console.log("downloadurl",downloadUrl)
//     const link = document.createElement('a');
//     link.href = downloadUrl;
//     link.download = url.split('/').pop(); // use filename from URL
//     document.body.appendChild(link);
//     link.click();
//     link.remove();
//     window.URL.revokeObjectURL(downloadUrl);
//   } catch (error) {
//     console.error('Error downloading file:', error);
//   }
// };

export const downloadReceipt = (url) => {
  try {
    if (!url) {
      console.error("No URL provided");
      return;
    }

    // Open the public file in a new browser tab
    window.open(url, "_blank", "noopener,noreferrer");
  } catch (error) {
    console.error("Error opening file:", error);
  }
};
