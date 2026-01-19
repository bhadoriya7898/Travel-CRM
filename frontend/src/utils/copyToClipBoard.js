const copyToClipBoard = async (text,message="Link copied to clipboard!") => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${message}`);
  } catch (err) {
    toast.error("Failed to copy!", err);
  }
};
