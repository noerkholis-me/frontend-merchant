export const searchFunc = (data: any, query: string, key : string) => {
  let res = data.filter((text: any) =>
    text[key].toLowerCase().includes(query.toLowerCase())
  );
  return res;
}