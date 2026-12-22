import assert from 'assert'
import mathjs from '../../../src/defaultInstance.js'

describe('core', function () {
  it('should create a mathjs instance', function () {
    const math = mathjs.create()
    assert.ok(math)
    assert.strictEqual(typeof math, 'object')
  })

  it('should have basic math functions available', function () {
    const math = mathjs.create()
    assert.ok(math.evaluate)
    assert.ok(math.add)
    assert.ok(math.multiply)
  })
})
