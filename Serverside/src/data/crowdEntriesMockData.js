const picturedEntries = [
  {
    id: 'entry-001',
    firstName: 'Alice',
    lastName: 'Johnson',
    sex: 'Female',
    entryTime: '11:05 AM',
    exitTime: null,
    dwellTime: null,
  },
  {
    id: 'entry-002',
    firstName: 'Brian',
    lastName: 'Smith',
    sex: 'Male',
    entryTime: '11:03 AM',
    exitTime: null,
    dwellTime: null,
  },
  {
    id: 'entry-003',
    firstName: 'Catherine',
    lastName: 'Lee',
    sex: 'Female',
    entryTime: '11:00 AM',
    exitTime: null,
    dwellTime: null,
  },
  {
    id: 'entry-004',
    firstName: 'David',
    lastName: 'Brown',
    sex: 'Male',
    entryTime: '10:50 AM',
    exitTime: '11:10 AM',
    dwellTime: '00:20',
  },
  {
    id: 'entry-005',
    firstName: 'Eva',
    lastName: 'White',
    sex: 'Female',
    entryTime: '11:20 AM',
    exitTime: '11:30 AM',
    dwellTime: '00:10',
  },
  {
    id: 'entry-006',
    firstName: 'Frank',
    lastName: 'Green',
    sex: 'Male',
    entryTime: '11:50 AM',
    exitTime: '12:10 AM',
    dwellTime: '00:20',
  },
  {
    id: 'entry-007',
    firstName: 'Grace',
    lastName: 'Taylor',
    sex: 'Female',
    entryTime: '10:50 AM',
    exitTime: '11:10 AM',
    dwellTime: '00:20',
  },
  {
    id: 'entry-008',
    firstName: 'Henry',
    lastName: 'Wilson',
    sex: 'Male',
    entryTime: '10:50 AM',
    exitTime: '11:10 AM',
    dwellTime: '00:20',
  },
  {
    id: 'entry-009',
    firstName: 'Isabella',
    lastName: 'Martinez',
    sex: 'Female',
    entryTime: '10:50 AM',
    exitTime: '11:10 AM',
    dwellTime: '00:20',
  },
  {
    id: 'entry-010',
    firstName: 'Jack',
    lastName: 'Thompson',
    sex: 'Male',
    entryTime: '10:50 AM',
    exitTime: '11:10 AM',
    dwellTime: '00:20',
  },
  {
    id: 'entry-011',
    firstName: 'Katherine',
    lastName: 'Anderson',
    sex: 'Female',
    entryTime: '10:50 AM',
    exitTime: '11:10 AM',
    dwellTime: '00:20',
  },
]

const additionalLastNames = ['Harris', 'Clark', 'Lewis', 'Walker']
const additionalEntryTimes = ['10:15 AM', '10:25 AM', '10:40 AM', '11:15 AM']
const additionalExitTimes = ['10:35 AM', '10:55 AM', '11:10 AM', '11:45 AM']
const additionalDwellTimes = ['00:20', '00:30', '00:30', '00:30']
const additionalEntries = additionalLastNames.flatMap((lastName, groupIndex) =>
  picturedEntries.map((person, personIndex) => {
    const index = groupIndex * picturedEntries.length + personIndex
    const isInPlace = index % 4 < 2

    return {
      id: `entry-${String(picturedEntries.length + index + 1).padStart(3, '0')}`,
      firstName: person.firstName,
      lastName,
      sex: person.sex,
      entryTime: additionalEntryTimes[index % additionalEntryTimes.length],
      exitTime: isInPlace
        ? null
        : additionalExitTimes[index % additionalExitTimes.length],
      dwellTime: isInPlace
        ? null
        : additionalDwellTimes[index % additionalDwellTimes.length],
    }
  }),
)

export const crowdEntries = [...picturedEntries, ...additionalEntries].map(
  ({ firstName, lastName, ...entry }) => ({
    ...entry,
    name: `${firstName} ${lastName}`,
  }),
)
