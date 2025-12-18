import AccordionBase from "./AccordionBase"

export default function AccordionIdentitasSiswa({ title, fields }) {
  if (!fields || fields.length === 0) return null

  return (
    <AccordionBase title={title} >
      <div className="flex flex-col gap-4 text-xs">
        {fields.map((field, index) => {
          // CASE: 2 kolom sejajar
        if (field.row) {
  const width = 100 / field.row.length

  return (
    <div key={index} className="flex gap-2 w-full">
      {field.row.map((item, idx) => (
        <div
          key={idx}
          className="flex-1"
          style={{ width: `${width}%` }}
        >
          <Field label={item.label} value={item.value} />
        </div>
      ))}
    </div>
  )
}


          // CASE: full width
          if (field.full) {
            return (
              <div key={index} className="w-full">
                <Field label={field.label} value={field.value} />
              </div>
            )
          }

          // DEFAULT: normal field
          return (
            <Field
              key={index}
              label={field.label}
              value={field.value}
            />
          )
        })}
      </div>
    </AccordionBase>
  )
}

function Field({ label, value }) {
  return (
    <div className="w-full">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <div className="rounded-md bg-gray-100 px-3 py-2 text-gray-800">
        {value || "-"}
      </div>
    </div>
  )
}
