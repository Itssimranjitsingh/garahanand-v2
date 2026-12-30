const controlStyles =
  'mt-2 min-h-12 w-full rounded-sm border border-charcoal/40 bg-transparent px-4 py-2 text-lg';

type FieldProps = {
  name: string;
  label: string;
  hint?: string;
  required?: boolean;
};

function FieldLabel(props: FieldProps & { children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={props.name} className="text-lg font-medium">
        {props.label}
        {props.required ? (
          <span aria-hidden className="text-rust">
            {' *'}
          </span>
        ) : null}
      </label>
      {props.children}
      {props.hint ? (
        <p
          id={`${props.name}-hint`}
          className="mt-2 text-base text-charcoal/75"
        >
          {props.hint}
        </p>
      ) : null}
    </div>
  );
}

export function TextField(
  props: FieldProps & {
    type?: 'text' | 'tel' | 'email';
    autoComplete: string;
    pattern?: string;
  }
) {
  return (
    <FieldLabel {...props}>
      <input
        id={props.name}
        name={props.name}
        type={props.type ?? 'text'}
        autoComplete={props.autoComplete}
        required={props.required}
        pattern={props.pattern}
        title={props.pattern ? props.hint : undefined}
        aria-describedby={props.hint ? `${props.name}-hint` : undefined}
        className={controlStyles}
      />
    </FieldLabel>
  );
}

export function SelectField(
  props: FieldProps & { placeholder: string; options: string[] }
) {
  return (
    <FieldLabel {...props}>
      <select
        id={props.name}
        name={props.name}
        required={props.required}
        defaultValue=""
        aria-describedby={props.hint ? `${props.name}-hint` : undefined}
        className={`${controlStyles} cursor-pointer`}
      >
        <option value="" disabled>
          {props.placeholder}
        </option>
        {props.options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </FieldLabel>
  );
}

export function TextAreaField(props: FieldProps) {
  return (
    <FieldLabel {...props}>
      <textarea
        id={props.name}
        name={props.name}
        rows={4}
        maxLength={1000}
        required={props.required}
        aria-describedby={props.hint ? `${props.name}-hint` : undefined}
        className={controlStyles}
      />
    </FieldLabel>
  );
}

export function CheckboxGroup(props: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <fieldset>
      <legend className="text-lg font-medium">{props.label}</legend>
      <div className="mt-2 grid gap-x-6 sm:grid-cols-2">
        {props.options.map((option) => (
          <label
            key={option}
            className="flex min-h-11 cursor-pointer items-center gap-3 text-lg leading-snug"
          >
            <input
              type="checkbox"
              name={props.name}
              value={option}
              className="size-5 shrink-0 cursor-pointer accent-lapis"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
