import { ExternalLink } from "lucide-react";
import type {
  ListBlock,
  ParagraphBlock,
  Reference,
  ReferencesBlock,
  ReportBlock,
  ReportSection,
  TableBlock,
} from "@/data/report";

function ReferenceItem({ reference }: { reference: Reference }) {
  return (
    <li className="reference-item">
      <span>{reference.text}</span>
      {reference.urls?.map((url, index) => (
        <span key={url} className="reference-link-wrap">
          {index === 0 ? " " : " ("}
          <a
            className="reference-link"
            href={url}
            target="_blank"
            rel="noreferrer noopener"
          >
            {url}
            <ExternalLink
              aria-hidden="true"
              className="reference-link-icon"
              strokeWidth={1.7}
            />
          </a>
          {index > 0 ? ")" : null}
        </span>
      ))}
    </li>
  );
}

function Paragraph({ block }: { block: ParagraphBlock }) {
  return (
    <p className="report-paragraph">
      {block.lead ? (
        <>
          <strong className="report-lead">{block.lead}</strong>{" "}
        </>
      ) : null}
      {block.text}
    </p>
  );
}

function List({ block }: { block: ListBlock }) {
  return (
    <div className="report-list-block">
      {block.lead ? (
        <p className="report-list__lead">
          <strong className="report-lead">{block.lead}</strong>
        </p>
      ) : null}
      <ul className="report-list" aria-label={block.lead}>
        {block.items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            <strong>{item.label}</strong> {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DataTable({ block }: { block: TableBlock }) {
  return (
    <div className="report-table-wrap">
      <table
        className={`report-table${block.stack ? " report-table--stack" : ""}`}
      >
        <caption>{block.caption}</caption>
        <thead>
          <tr>
            {block.columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={`${block.caption}-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td
                  key={`${block.caption}-${rowIndex}-${cellIndex}`}
                  data-label={block.columns[cellIndex]}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReferenceList({ block }: { block: ReferencesBlock }) {
  return (
    <ul className="reference-list">
      {block.items.map((reference, index) => (
        <ReferenceItem key={`${reference.text}-${index}`} reference={reference} />
      ))}
    </ul>
  );
}

function Block({ block }: { block: ReportBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <Paragraph block={block} />;
    case "list":
      return <List block={block} />;
    case "table":
      return <DataTable block={block} />;
    case "references":
      return <ReferenceList block={block} />;
  }
}

export function ReportPage({ section }: { section: ReportSection }) {
  const eyebrow =
    section.number !== null
      ? `Section ${section.number} of 9`
      : section.id === "references"
        ? "Sources"
        : "AI disclosure";

  return (
    <article className="report-page" aria-labelledby="report-page-title">
      <header className="report-page__header">
        <p className="report-page__eyebrow">{eyebrow}</p>
        <h1 id="report-page-title" className="report-page__title">
          {section.title}
        </h1>
        <div className="report-page__rule" aria-hidden="true" />
      </header>

      <div className="report-page__body">
        {section.blocks.map((block, index) => (
          <Block key={`${section.id}-${block.kind}-${index}`} block={block} />
        ))}
      </div>
    </article>
  );
}
