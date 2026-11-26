module.exports = modelTransformation;

function modelTransformation(input) {
  if (input.data) return input;

  var given = input.basicData || {};
  var basic = (input.models && input.models.data && input.models.data.basicData) || {};
  var name = basic.name || given.name || "calculator";
  var packageInfo = basic.packageInfo || given.packageInfo || {};

  return {
    features: input.features || [],
    data: {
      title: given.title || name,
      description: given.description || name,
      maven: {
        group: packageInfo.group || "es.udc.lbd",
        artifact: packageInfo.artifact || artifactOf(name),
        version: basic.version || given.version || "0.1",
      },
    },
  };
}

function artifactOf(name) {
  return name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .replace(/[^\w]+/g, "-")
    .replace(/_/g, "-")
    .toLowerCase();
}
