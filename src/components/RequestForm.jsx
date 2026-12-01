import { useForm } from "react-hook-form";

import { SPECIES, LABELS } from "../data/species.js";

function RequestForm({ onSent }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function sendRequest(data) {
    console.log(JSON.stringify(data, null, 2));
  }

  return (
    <section className="panel">
      <h2 className="panel-title">Your pet</h2>
      <form className="request-form" onSubmit={handleSubmit(sendRequest)}>
        <div className="field">
          <label className="field-label" htmlFor="petName">Pet's name</label>
          <input id="petName" className="input" {...register("petName")} />
        </div>

        <div className="field-row">
          <div className="field">
            <label className="field-label" htmlFor="species">Animal</label>
            <select id="species" className="input" {...register("species")}>
              <option value="">Choose one</option>
              {SPECIES.map((kind) => (
                <option key={kind} value={kind}>
                  {LABELS[kind]}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="weightKg">Weight (kg)</label>
            <input
              id="weightKg"
              className="input"
              type="number"
              step="0.1"
              {...register("weightKg")}
            />
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="otherSpecies">Which animal?</label>
          <input id="otherSpecies" className="input" {...register("otherSpecies")} />
        </div>

        <div className="field-row">
          <div className="field">
            <label className="field-label" htmlFor="day">Day</label>
            <input
              id="day"
              className={errors.day ? "input input-error" : "input"}
              type="date"
              {...register("day", { required: "Choose a day" })}
            />
            {errors.day && (
              <p className="field-error">{errors.day.message}</p>
            )}
          </div>

          function sendRequest(data) {
            console.log(JSON.stringify(data, null, 2))
          }

          <div className="field">
            <label className="field-label" htmlFor="phone">Your phone</label>
            <input
              id="phone"
              className={errors.phone ? "input input-error" : "input"}
              type="tel"
              {...register("phone", { required: "Enter a phone number" })}
            />
            {errors.phone && (
              <p className="field-error">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="reason">Reason for the visit</label>
          <textarea
            id="reason"
            className={errors.reason ? "input input-error" : "input"}
            rows="3"
            {...register("reason", {
              required: "Say why your pet needs to be seen",
            })}
          />
          {errors.reason && (
            <p className="field-error">{errors.reason.message}</p>
          )}
        </div>

        <button className="send-button">Send request</button>
      </form>
    </section>
  );
}

export default RequestForm;
