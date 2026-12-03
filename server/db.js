import mongoose from 'mongoose';

// Logs a safe summary of MONGO_URI (never the password) to diagnose
// misconfigured hosting variables, e.g. quotes, a pasted "MONGO_URI=" prefix,
// whitespace, or an empty Railway reference variable.
function describeMongoUri(uri) {
  if (uri === undefined) return 'MONGO_URI is not set';
  return JSON.stringify({
    length: uri.length,
    first10: uri.slice(0, 10),
    startsWithScheme: /^mongodb(\+srv)?:\/\//.test(uri),
    hasQuotes: /^["']|["']$/.test(uri),
    hasWhitespace: /\s/.test(uri),
    hasVarNamePrefix: uri.startsWith('MONGO_URI'),
    hasUnresolvedReference: uri.includes('${{'),
  });
}

export default async function connectDB() {
  const uri = process.env.MONGO_URI;
  console.log('MONGO_URI check:', describeMongoUri(uri));
  const conn = await mongoose.connect(uri);
  console.log('MongoDB connected:', conn.connection.host);
}
