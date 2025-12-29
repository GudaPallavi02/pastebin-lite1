import { prisma } from "../../lib/db";

export async function getServerSideProps({ params, res }) {
  const paste = await prisma.paste.findUnique({ where: { id: params.id } });
  if (!paste) {
    res.statusCode = 404;
    return { notFound: true };
  }
  return { props: { content: paste.content } };
}

export default function PastePage({ content }: { content: string }) {
  return (
    <pre style={{ whiteSpace: "pre-wrap", padding: 20 }}>
      {content}
    </pre>
  );
}