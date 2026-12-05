import {writeFile} from 'node:fs/promises';

await writeFile('out/index.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SH Tech Studio</title>
<meta http-equiv="refresh" content="0; url=./en/">
<link rel="canonical" href="${process.env.SITE_URL}${process.env.SITE_BASE_PATH ?? ''}/en/">
</head>
<body><a href="./en/">Open SH Tech Studio</a></body>
</html>
`);