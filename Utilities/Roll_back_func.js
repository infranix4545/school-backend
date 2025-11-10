const { default: mongoose } = require("mongoose");

const roll_back_function = async (func, res) => {
    let aborted = false;
    let ended = false;
    // session.startTransaction();
    const session = await mongoose.startSession();
    try {
        // await session.withTransaction(func)
        session.startTransaction();
        await func();
        await session.commitTransaction();
    } catch (error) {
        console.error('Transaction aborted ==>', error);
        if (!aborted) {
            aborted = true;
            await session.abortTransaction();
        }
        res.send({ 'Transaction aborted': error });
    } finally {
        if (!ended) {
            ended = true;
            await session.endSession();
        }
    }
}

module.exports = roll_back_function;