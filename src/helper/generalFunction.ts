export const searchFunc = (data: any, query: string, key: string) => {
  let res = data.filter((text: any) =>
    text[key].toLowerCase().includes(query.toLowerCase())
  );
  return res;
}

export const getDecryptedUser = () => {
  const localStorage =
    window.localStorage.getItem('@sandboxdata',
    ) ?? undefined;
  return JSON.parse(localStorage ?? '{}');
};

export const isAuthenticated = () => {
  let isExpired = false
  const decrypt = getDecryptedUser()
  if (decrypt && decrypt.Auth) {
    const auth = JSON.parse(decrypt.Auth)
    if (auth && auth.data && auth.data.expired_date > new Date().toISOString()) {
      isExpired = true;
    }
  }

  return isExpired;
};

export const getToken = () => {
  let token = ''
  const decrypt = getDecryptedUser()
  if (decrypt && decrypt.Auth) {
    const auth = JSON.parse(decrypt.Auth)
    if (auth && auth.data && auth.data.access_token) {
      token = auth.data.access_token
    }
  }

  return token;
};