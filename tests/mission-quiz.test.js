const assert = require('node:assert/strict');
const test = require('node:test');
const chatHandler = require('../api/chat');

function makeResponse() {
  return {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

async function callQuiz(body, ip) {
  const res = makeResponse();
  await chatHandler({
    method: 'POST',
    headers: {},
    socket: { remoteAddress: ip },
    body: { mode: 'mission_quiz', ui_lang: 'id', ...body }
  }, res);
  return res;
}

test('mission quiz question returns four choices without exposing the answer key', async () => {
  const res = await callQuiz({
    action: 'question',
    mission_id: 'coffee-shop',
    question_index: 0
  }, 'mission-quiz-question-test');

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.question_number, 1);
  assert.equal(res.body.total_questions, 5);
  assert.equal(res.body.options.length, 4);
  assert.deepEqual(res.body.options.map((option) => option.id), ['A', 'B', 'C', 'D']);
  assert.equal(Object.hasOwn(res.body, 'correct_option'), false);
  assert.equal(Object.hasOwn(res.body, 'explanation_id'), false);
});

test('mission quiz answer is checked server-side and permits quick quiz interactions', async () => {
  const question = await callQuiz({
    action: 'question',
    mission_id: 'coffee-shop',
    question_index: 0
  }, 'mission-quiz-fast-flow-test');
  const answer = await callQuiz({
    action: 'answer',
    mission_id: 'coffee-shop',
    question_index: 0,
    selected_option: 'A'
  }, 'mission-quiz-fast-flow-test');

  assert.equal(question.statusCode, 200);
  assert.equal(answer.statusCode, 200);
  assert.equal(answer.body.is_correct, true);
  assert.equal(answer.body.correct_option, 'A');
  assert.match(answer.body.explanation_id, /sopan/);
  assert.ok(answer.body.target_phrase);
});

test('mission quiz marks an incorrect choice and returns the best response', async () => {
  const res = await callQuiz({
    action: 'answer',
    mission_id: 'coffee-shop',
    question_index: 0,
    selected_option: 'D'
  }, 'mission-quiz-wrong-answer-test');

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.is_correct, false);
  assert.equal(res.body.correct_option, 'A');
  assert.match(res.body.feedback_id, /Jawaban paling sesuai/);
});

test('mission quiz rejects unknown missions, out-of-range questions and invalid options', async () => {
  const unknown = await callQuiz({
    action: 'question',
    mission_id: 'not-a-real-lesson',
    question_index: 0
  }, 'mission-quiz-unknown-test');
  const outOfRange = await callQuiz({
    action: 'question',
    mission_id: 'coffee-shop',
    question_index: 20
  }, 'mission-quiz-range-test');
  const invalidOption = await callQuiz({
    action: 'answer',
    mission_id: 'coffee-shop',
    question_index: 0,
    selected_option: 'Z'
  }, 'mission-quiz-option-test');

  assert.equal(unknown.statusCode, 400);
  assert.equal(unknown.body.code, 'MISSION_QUIZ_NOT_FOUND');
  assert.equal(outOfRange.statusCode, 400);
  assert.equal(outOfRange.body.code, 'MISSION_QUIZ_QUESTION_INVALID');
  assert.equal(invalidOption.statusCode, 400);
  assert.equal(invalidOption.body.code, 'MISSION_QUIZ_OPTION_INVALID');
});
