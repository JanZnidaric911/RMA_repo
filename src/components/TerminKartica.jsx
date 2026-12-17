// "2027-01-29" -> "petek, 29. januar 2027"
function oblikujDatum(datum) {
  return new Date(datum).toLocaleDateString('sl-SI', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Ena kartica (element <article>) za en termin (prej funkcija ustvariKartico).
function TerminKartica({ termin }) {
  const zasedeno = termin.prostaMesta === 0

  return (
    <article className="termin-kartica">
      <h3>{termin.naslov}</h3>
      <p className="termin-kartica__datum">
        <time dateTime={termin.datum}>{oblikujDatum(termin.datum)}</time>
      </p>
      <p className="termin-kartica__kraj">{termin.kraj}</p>
      <p>{termin.opis}</p>
      {/* Če ni prostih mest, napišemo "Zasedeno", sicer število mest. */}
      {zasedeno ? (
        <p className="mesta mesta--zasedeno">Zasedeno</p>
      ) : (
        <p className="mesta mesta--prosto">Prosta mesta: {termin.prostaMesta}</p>
      )}
    </article>
  )
}

export default TerminKartica
