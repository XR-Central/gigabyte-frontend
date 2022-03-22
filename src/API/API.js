export const getchatToken = async (uid) => {
  var myHeaders = new Headers();

  var raw = JSON.stringify({
    uid: uid,
  });

  var requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow",
  };

  const result = await fetch(
    "https://d5q2x0p901.execute-api.ap-south-1.amazonaws.com/default/GIGABYTE_AgoraRTMToken",
    requestOptions
  ).catch((error) => console.log("error", error));
  const jsonResult = await result.json();
  return jsonResult;
};
