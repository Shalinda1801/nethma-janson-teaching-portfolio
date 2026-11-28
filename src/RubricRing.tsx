import { Pie, PieChart, ResponsiveContainer } from 'recharts'

export default function RubricRing({total}: {total: number}) {
  const marks = [
    {name:'Weighted marks', value:total, fill:'#1c3553'},
    {name:'Remaining marks', value:100-total, fill:'#e5dbca'},
  ]

  return <div className="score-chart" aria-hidden="true">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart accessibilityLayer={false}>
        <Pie data={marks} dataKey="value" nameKey="name" startAngle={90} endAngle={-270} innerRadius="76%" outerRadius="99%" stroke="none" isAnimationActive={false}/>
      </PieChart>
    </ResponsiveContainer>
  </div>
}
