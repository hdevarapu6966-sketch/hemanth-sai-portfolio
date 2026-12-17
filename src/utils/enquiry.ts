// Draft only. A future sending endpoint must validate and rate-limit requests
// server-side, keep provider keys private and confirm delivery before reporting it.
export function prepareEnquiry(data: FormData, types: string[], email: string) {
  const read = (key: string) => String(data.get(key) ?? '').trim()
  const type = read('type')
  const description = read('description')
  const errors: Record<string, string> = {}
  if (!types.includes(type)) errors.type = 'Choose a project type or select Other.'
  if (!description) errors.description = 'Describe what you want to build or the problem you want to solve.'
  if (Object.keys(errors).length) return { errors }

  const subject = 'Project enquiry — ' + type
  const body = [
    'Project type: ' + type,
    'Budget range: ' + (read('budget') || 'Open to discussion'),
    'Expected timeline: ' + (read('timeline') || 'Flexible'),
    '', description
  ].join('\r\n')
  const href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  return { errors, draft: { subject, body, href } }
}

