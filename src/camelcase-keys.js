function toCamel(key) {
  return key.replace(/_([a-z])/g, (_, c) => c.toUpperCase())
}

function camelCaseKeys(rows) {
  const convert = row => {
    const result = {}
    for (const key of Object.keys(row)) {
      result[toCamel(key)] = row[key]
    }
    return result
  }

  return Array.isArray(rows) ? rows.map(convert) : convert(rows)
}

module.exports = camelCaseKeys
