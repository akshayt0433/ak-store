import supabase from "../lib/supabase";

export async function uploadProductImage(file) {
  const fileName = `${Date.now()}-${file.name}`;

  const { error } = await supabase.storage
    .from("products")
    .upload(fileName, file);

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from("products").getPublicUrl(fileName);

  return data.publicUrl;
}

export async function deleteProductImage(imageUrl) {
  if (!imageUrl) {
    return;
  }

  const fileName = imageUrl.split("/").pop();

  if (!fileName) {
    return;
  }

  await supabase.storage.from("products").remove([fileName]);
}
